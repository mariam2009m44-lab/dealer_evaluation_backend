# خطوات النشر على جوجل بلاي (اللي مريم تعمله بنفسها)

1. **تسجيل حساب مطور**: https://play.google.com/console — رسوم لمرة واحدة $25 تدفعها هي من حسابها. الحسابات الشخصية الجديدة مطلوب منها اختبار مغلق (12 مختبر لمدة 14 يوم) قبل النشر العام.
2. **إنشاء تطبيق جديد**: الاسم "PriceScope | برايس سكوب"، اللغة الافتراضية العربية، تطبيق مجاني.
3. **رفع الحزمة**: من الإصدار > الإصدارات، رفع ملف app-release-signed.aab (موجود في storefront/android/ بعد البناء).
4. **Play App Signing**: قبول الاشتراك (جوجل تدير مفتاح التوقيع النهائي؛ مفتاح الرفع المحلي قابل للاستبدال لو ضاع).
5. **بعد أول رفع**: من قسم App integrity / App signing نسخ بصمة SHA-256 لشهادة توقيع التطبيق وإرسالها لي (ليست سرية) لتحديث frontend/.well-known/assetlinks.json حتى يفتح التطبيق بدون شريط المتصفح.
6. **النماذج**: Data safety و Content rating — الإجابات الجاهزة في storefront/DATA-SAFETY-AND-RATING.md. سياسة الخصوصية: https://mariam2009m44-lab.github.io/dealer_evaluation_backend/privacy.html
7. **صفحة المتجر**: النصوص والصور الجاهزة في storefront/ (PLAY-LISTING.md، feature-graphic-1024x500.png، أيقونة 512 في frontend/assets/icons/icon-512.png، لقطات الشاشة).
8. **الاختبار المغلق**: إنشاء مسار اختبار مغلق ودعوة 12 مختبراً بالبريد، الانتظار 14 يوماً، ثم طلب صلاحية الإنتاج والإجابة عن نتائج الاختبار. الموافقة ليست تلقائية.

المصدر الرسمي لشروط الحسابات الشخصية الجديدة: https://support.google.com/googleplay/android-developer/answer/14151465?hl=en

مهم: ملف assetlinks.json يجب وضعه على جذر النطاق https://mariam2009m44-lab.github.io/.well-known/assetlinks.json وليس داخل مسار المشروع فقط.
