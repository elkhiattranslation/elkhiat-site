// This module runs both in the browser and in the Pages Function.
export const MAX_FILE_BYTES = 8 * 1024 * 1024;

export const MAX_FILES = 8;
export const MAX_TOTAL_BYTES = 24 * 1024 * 1024;

// Allow slow mobile uploads plus time to receive the storage receipt.
// Small requests retain the original 90 s wait. Large requests cap at 5 min.
export function uploadTimeoutMs(files) {
  const bytes = files.reduce((total, file) => total + file.size, 0);
  return Math.min(300000, Math.max(90000, 30000 + Math.ceil(bytes / 1024 / 1024) * 12000));
}

export async function validateFiles(files) {
  if (!files.length) return 'file_required';
  if (files.length > MAX_FILES) return 'file_count';
  let total = 0;
  for (const file of files) {
    const error = await validateFile(file);
    if (error) return error;
    total += file.size;
  }
  // The picker can defer the aggregate error until JPEG compression, never individual errors.
  return total > MAX_TOTAL_BYTES ? 'file_total' : null;
}

// Keep local leading zeroes. A pasted international number may start with 00.
export function normalizePhone(value) {
  if (typeof value !== 'string' || value.length > 40) return '';
  const phone = value.trim()
    .replace(/[٠-٩۰-۹]/g, digit => String(digit.charCodeAt(0) % 16))
    .replace(/[ ()\u00a0\u202f\u200e\u200f-]/g, '')
    .replace(/^00/, '+');
  if (!/^(?:\+[1-9]\d{6,14}|\d{7,15})$/.test(phone) || !/[1-9]/.test(phone)) return '';
  if (/^01[0125]/.test(phone) && phone.length !== 11) return '';
  return phone;
}

export function isValidEmail(value) {
  return typeof value === 'string' && value.length <= 150 &&
    !/[\p{Cc}\p{Cf}]/u.test(value) &&
    /^[^\s@<>]+@[^\s@<>.]+(?:\.[^\s@<>.]+)+$/.test(value);
}

const fileTypes = new Map([
  ['pdf', 'application/pdf'],
  ['jpeg', 'image/jpeg'], ['jpg', 'image/jpeg'],
  ['png', 'image/png'], ['webp', 'image/webp']
]);

export function extension(file) {
  return /\.([a-z0-9]+)$/i.exec(file.name)?.[1].toLowerCase();
}

// Verify an inexpensive file envelope. No decoding of user-supplied documents.
async function hasSignature(file, expected) {
  const head = new Uint8Array(await file.slice(0, 32).arrayBuffer());
  const first = (...bytes) => bytes.every((n, index) => head[index] === n);
  const text = String.fromCharCode(...head);
  switch (expected) {
    case 'application/pdf': {
      if (!/^%PDF-[12]\.\d/.test(text)) return false;
      const tail = await file.slice(-1024).text();
      return tail.includes('%%EOF');
    }
    case 'image/jpeg': {
      if (!first(0xff, 0xd8, 0xff)) return false;
      const tail = new Uint8Array(await file.slice(-2).arrayBuffer());
      return tail[0] === 0xff && tail[1] === 0xd9;
    }
    case 'image/png':
      return first(137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13)
        && text.slice(12, 16) === 'IHDR' && file.size >= 45;
    case 'image/webp':
      return text.startsWith('RIFF') && /^WEBPVP8[ XL]/.test(text.slice(8))
        && new DataView(head.buffer).getUint32(4, true) === file.size - 8;
    default:
      return false;
  }
}

export async function validateFile(file) {
  if (!file || typeof file.name !== 'string' || !file.name || !file.size) return 'file_required';
  if (file.size > MAX_FILE_BYTES) return 'file_size';
  const expected = fileTypes.get(extension(file));
  // Some operating systems return a generic MIME type for a valid file.
  if (!expected || (file.type && ![expected, 'application/octet-stream'].includes(file.type))) {
    return 'file_type';
  }
  try {
    return (await hasSignature(file, expected)) ? null : 'file_type';
  } catch {
    return 'file_type';
  }
}
