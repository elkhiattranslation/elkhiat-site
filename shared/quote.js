// This module runs both in the browser and in the Pages Function.
export const MAX_FILE_BYTES = 8 * 1024 * 1024;

export function isValidContact(value) {
  if (typeof value !== 'string') return false;
  const contact = value.trim();
  if (!contact || contact.length > 150 || /[\p{Cc}\p{Cf}]/u.test(contact)) return false;
  if (contact.includes('@')) {
    return /^[^\s@<>]+@[^\s@<>.]+(?:\.[^\s@<>.]+)+$/.test(contact);
  }
  return /^\+?[0-9٠-٩۰-۹]{7,15}$/.test(contact.replace(/[ ()-]/g, ''));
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
