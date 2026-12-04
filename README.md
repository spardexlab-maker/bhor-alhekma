# بحور الحكمة — Buhoor Al-Hikma

الموقع الرسمي لشركة **بحور الحكمة للتجارة والمقاولات العامة وخدمات التنظيف المحدودة**، وهو موقع ثابت (Static) ثنائي اللغة (عربي / English).

## الملفات
| الملف | الوصف |
|---|---|
| `index.html` | الصفحة الرئيسية بكل الأقسام |
| `assets/css/style.css` | التصميم |
| `assets/js/main.js` | التفاعل: اللغة، الحركات، العدادات، تفاصيل المشاريع، نموذج التواصل |
| `assets/img/logo-mark.svg` | الشعار |
| `404.html`, `robots.txt`, `sitemap.xml`, `_headers` | ملفات الاستضافة ومحركات البحث |

## النشر على Cloudflare Pages (مجاناً)
1. Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. اختر هذا المستودع والفرع.
3. Framework preset: **None** · Build command: *(فارغ)* · Output directory: `/`
4. بعد النشر: **Custom domains** → أضف `buhooralhikma.com` و `www.buhooralhikma.com`.

## تعديل بيانات التواصل
الإيميلات (`info@`, `projects@`, `hr@`) موجودة في `index.html` وفي نموذج التواصل داخل `assets/js/main.js` (ابحث عن `buhooralhikma.com`).

## اللغة
- العربية افتراضياً، والإنكليزية عبر زر **EN** أو الرابط `/?lang=en`.
- كل نص مكتوب مرتين: `<span data-l="ar">…</span><span data-l="en">…</span>`.
