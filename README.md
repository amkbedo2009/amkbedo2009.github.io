# BeDo Portfolio

موقع static بـ HTML و CSS و JavaScript فقط. مفيش builder ولا تثبيت ولا أوامر build.

## الفولدرات
- `index.html` المحتوى والأقسام
- `css/style.css` التصميم والدخلة (اللون: `--accent` في أول الملف)
- `js/main.js` المشاريع والترجمة الإنجليزي وزرار Skip
- `assets/img/` الصور
- `assets/vendor/fontawesome/` الأيقونات (محلية)
- الخطوط Orbitron و Cairo بتتحمّل من Google Fonts

## التشغيل
فك الضغط وافتح `index.html` في المتصفح.

## التعديل
- المشاريع: املأ مصفوفة `projects` أول `js/main.js`، وحط الصور في `assets/img/`.
- النص العربي: في `index.html`. النص الإنجليزي: الكائن `en` في `js/main.js`. لو عدّلت نص عدّله في الاتنين.
- صورة الدخلة: `person.webp` (مقصوصة بخلفية شفافة) و `hero-bg.jpg` (الخلفية). لازم يبقوا بنفس المقاس.
- توقيت الدخلة: قسم "الدخلة السينمائية" وسطور `animation` في `css/style.css`.
- الشهادات: مفيش قسم ليها دلوقتي.

## الرفع على GitHub Pages
1. اعمل حساب على github.com.
2. New repository، الاسم `USERNAME.github.io` (مكان USERNAME اسم حسابك)، Public.
3. Add file ثم Upload files، واسحب **محتويات** الفولدر (مش الفولدر نفسه) وبعدين Commit. لازم `index.html` يبقى في الجذر.
4. Settings ثم Pages: Source = Deploy from a branch، والفرع `main` و `/ (root)`.
5. بعد دقايق الموقع يفتح على `https://USERNAME.github.io`.

### بديل: Cloudflare Pages
Workers & Pages ثم Create ثم Pages ثم Upload assets. ارفع الفولدر واختار اسم زي `bedo-portfolio`.

## الدومين: bedo.is-a.dev
وقت الفحص (16 ديسمبر 2026) موقع is-a.dev كان بيقول إن `bedo` متاح. الحجز بأسبقية الطلب.

**مهم:** is-a.dev بيطلب إنك **متستخدمش AI في كتابة الطلب**. اكتب ملف الطلب والـ Pull Request بنفسك من التوثيق:
- https://github.com/is-a-dev/register
- https://docs.is-a.dev/domain-structure/
- https://docs.is-a.dev/guides/github-pages/

1. ارفع الموقع الأول واتأكد إنه شغال.
2. اعمل Fork للـ repo بتاع `is-a-dev/register`.
3. أضف ملف `domains/bedo.json` حسب التوثيق: بيانات `owner`، وسجل `CNAME` يشاور على `USERNAME.github.io`.
4. افتح Pull Request، املأ القالب كله، وتابع أي تعديلات يطلبوها.
5. بعد القبول: في الـ repo بتاعك Settings ثم Pages ثم Custom domain، اكتب `bedo.is-a.dev` واحفظ.
6. لما الفحص ينجح فعّل Enforce HTTPS.
7. (مستحسن) وثّق الدومين من إعدادات حسابك في Pages، حسب دليل GitHub Pages فوق.

لو هتستخدم Cloudflare Pages: أضف `bedo.is-a.dev` في Custom domains للمشروع، وخلي الـ CNAME يشاور على `اسم-المشروع.pages.dev`.

## لو الاسم اتحجز
- `abdelrahman-bedo.is-a.dev` أو `bedo-dev.is-a.dev` (لم أفحصهم)
- `bedo.eu.org` من https://nic.eu.org (لم أقدر أتأكد إنه متاح، والموافقة ممكن تاخد شهور أو متجيش)
- مؤقتًا: `bedo-portfolio.pages.dev` (لم أفحصه)
