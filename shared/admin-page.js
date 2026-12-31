export const page=`<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>طلبات الترجمة | مكتب الخياط</title>
<meta name="robots" content="noindex,nofollow">
<link rel="icon" href="/mark.svg"><link rel="stylesheet" href="/office.css?v=3">
<script src="/office.js?v=3" defer></script>
</head>
<body>
<header><div class="wrap"><img src="/mark.svg" width="46" height="46" alt=""><b>الخياط للترجمة المعتمدة</b><span>إدارة المكتب</span>
<a href="/cdn-cgi/access/logout"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 4H4v16h6M9 12h12m-5-5 5 5-5 5"/></svg>تسجيل الخروج</a></div></header>
<main class="wrap">
<div class="heading"><div><h1>طلبات الترجمة</h1><p id="subtitle">الطلبات المحفوظة حاليًا في المكتب</p></div>
<button id="reload" class="primary"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 5v6h-6M3 19v-6h6M4 9a8.6 8.6 0 0 1 14.5-3l2.5 4M20 15a8.6 8.6 0 0 1-14.5 3L3 14"/></svg>تحديث الطلبات</button></div>
<nav id="stats" aria-label="تصفية حسب الحالة"></nav>
<section class="box" aria-label="قائمة الطلبات">
<div class="tools"><label class="query"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg><input type="search" id="search" placeholder="ابحث بالاسم، رقم الطلب أو وسيلة التواصل" aria-label="بحث في الطلبات" autocomplete="off"></label>
<select id="order" aria-label="ترتيب الطلبات"><option value="recent">الأحدث أولًا</option><option value="due">الأقرب للتسليم</option></select></div>
<div role="status" id="message"></div>
<table aria-label="طلبات الترجمة"><thead><tr><th>العميل</th><th>الخدمة واللغة</th><th>تاريخ الطلب</th><th>التسليم</th><th>السعر بالجنيه</th><th>الحالة</th><th>التفاصيل</th></tr></thead><tbody></tbody></table>
<div class="pager"><button id="prev">السابق</button><span id="count"></span><button id="next">التالي</button></div>
</section>
<p class="notice">تشمل الإحصائيات الطلبات المحفوظة فقط. راجع الطلبات قبل انتهاء مدة الاحتفاظ بملفات التسعير.</p>
</main>
<dialog id="detail" aria-labelledby="name">
<div class="title"><h2 id="name" dir="auto"></h2><button id="close" aria-label="إغلاق" autofocus>×</button></div>
<div class="content">
<div class="identity"><small>رقم الطلب</small><bdi id="ref" dir="ltr"></bdi></div>
<div class="facts">
<div><small>الخدمة واللغة المطلوبة</small><b id="service"></b></div>
<div><small>وقت الاستلام بتوقيت القاهرة</small><b id="received"></b></div>
<div><small>بيانات التواصل مع العميل</small><div id="contact"></div></div>
<div><small>ملاحظات العميل</small><p dir="auto" id="notes"></p></div>
</div>
<div class="file"><select id="attachments" aria-label="اختر المرفق"></select><b id="fileinfo" dir="ltr"></b><button id="view" aria-controls="viewer" aria-expanded="false">معاينة</button><a id="download">تحميل المستند ↓</a></div>
<div id="viewer"></div>
<form id="edit" autocomplete="off">
<label>حالة الطلب<select id="status"><option value="new">جديد</option><option value="working">قيد التنفيذ</option><option value="done">مكتمل</option></select></label>
<label>السعر بالجنيه<input id="price" type="number" step="0.01" min="0" max="99999999.99" dir="ltr"></label>
<label>تاريخ التسليم<input type="date" id="due" dir="ltr"></label>
<button class="primary">حفظ التعديلات</button>
</form>
<details id="danger"><summary>حذف الطلب والمستند</summary>
<p>سيُحذف الطلب وملفه نهائيًا من التخزين. اكتب آخر ٦ خانات من رقم الطلب للتأكيد <bdi id="suffix" dir="ltr"></bdi></p>
<input id="confirm" dir="ltr" maxlength="6" autocomplete="off" aria-label="تأكيد الحذف"><button id="remove" disabled>حذف نهائي</button></details>
<p id="result" role="status"></p>
</div></dialog>
</body></html>`;

