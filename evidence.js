import {sources,evidence,REVIEW_DATE} from './data.js';
// Updated only after inspecting the referenced official content.
const add=(id,vendor,title,url,note,verification='verified',method='قراءة مباشرة عبر الويب')=>sources[id]={vendor,title,url,note,verification,method,checkedAt:REVIEW_DATE};

add('zoho-pos-pricing','zoho','Zoho POS — الأسعار','https://www.zoho.com/en-sa/pos/pricing.html','تعرض الصفحة رمز الدولار وProfessional بقيم ٤٠ و٣٠ للموقع. السعودية والتضمين في One يحتاجان تأكيدًا.');
add('zoho-pos-features','zoho','Zoho POS — تفاصيل الميزات','https://www.zoho.com/en-sa/pos/features-list.html','تذكر القائمة تطبيقات الأجهزة والبيع دون اتصال والميزان والتقارير. العملة في هذه الصفحة AED؛ لا تُستخدم كسعر سعودي.');
add('qoyod-pricing','qoyod','قيود — الخطط والإضافات','https://www.qoyod.com/en/knowledge-base/qoyod-plans-and-pricing-subscription-tiers-features-add-ons/','تم فتح الصفحة الرسمية. تفاصيل القيم والحدود تحتاج قراءة موضعها قبل اعتماد السعر.');
add('daftra-pricing','daftra','دفترة — الخطط السعودية','https://www.daftra.com/plans?country_id=sa','الصفحة تعرض الشاملة بقيمة ٢٧٠٠ ر.س سنويًا (٢٢٥ مكافئًا شهريًا). تفاصيل الرسوم الإضافية تحتاج تحققًا مستقلًا.');
add('odoo-pricing','odoo','Odoo — الأسعار','https://www.odoo.com/pricing','تعذر جلب المحتوى في المحاولة الأولى. الأرقام في الحاسبة مرجع أولي من المواصفات، وليست عرضًا متحققًا.', 'blocked');
evidence('pos inventory purchase sales dashboards barcode transfers priceLists','zoho','A','zoho-pos-pricing','الميزة مذكورة في وصف Zoho POS الرسمي. يلزم اختيار الخطة المناسبة؛ هذا لا يثبت تضمين POS في Zoho One.');
evidence('branches warehouses tenUsers','zoho','P','zoho-pos-pricing','Professional يعلن ١٠ مستخدمين و٣ أجهزة للموقع؛ إدارة المواقع متاحة. تكلفة ثلاثة مستودعات وتوزيع المستخدمين بين التطبيقات تحتاج تأكيدًا.');
evidence('lots','zoho','P','zoho-pos-pricing','تتبع الدفعات موثق. صلاحية الدفعات في مسار العمل المطلوب تحتاج تحققًا إضافيًا.');
evidence('mobilePOS offlinePOS devices','zoho','P','zoho-pos-pricing zoho-pos-features','تطبيقات أجهزة مع بيع دون اتصال ومزامنة وطباعة ومسح باركود معلنة. يجب تأكيد نظام التشغيل والطراز والخطة.');
evidence('scaleDevice picking','zoho','P','zoho-pos-features','اسم الميزة وارد في جدول الميزات؛ نطاق الخطة والأجهزة المدعومة يحتاج تأكيدًا.');
evidence('api','zoho','P','zoho-pos-pricing','Zoho POS يعلن حدود API حسب الخطة؛ Professional يعرض ٥٠٠٠ طلب يوميًا. لكل تطبيق Zoho واجهاته وحدوده.');
