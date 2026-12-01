// Release audit: link availability is not the same as evidence of a feature.
import {sources,features,REVIEW_DATE} from './data.js';
import {linkChecks} from './link-audit.js';
function update(id,vendor,status,plan,comment,ids){
 const c=features.find(f=>f.id===id).cells[vendor];Object.assign(c,{status,plan,detail:comment,decisionPlan:plan,decisionComment:comment,decisionSource:ids[0],sources:ids});
}
function add(id,vendor,title,url,note,linkCheck='direct'){sources[id]={vendor,title,url,note,verification:'verified',method:'مراجعة المصدر في تدقيق ما قبل المشاركة',checkedAt:REVIEW_DATE,linkCheck};}
for(const [id,s] of Object.entries(sources))s.linkCheck=linkChecks[id]||'restricted';
add('audit-daftra-salla','daftra','دفترة — خطوات الربط مع سلة وحدود مزامنة الكميات','https://docs.daftra.com/en/tutorial/linking-your-salla-store-to-the-system/','الربط ينقل الطلبات المكتملة والفواتير والمرتجعات، ويخصم الكميات في دفترة؛ لا يثبت تحديث الرصيد المستمر من دفترة إلى سلة. راجع أيضًا سؤال مزامنة المخزون.');
add('audit-qoyod-pos','qoyod','قيود — دليل تطبيق نقاط البيع','https://www.qoyod.com/en/knowledge-base/pos-application-guide/','تطبيق Android 7+ وSunmi وWindows عبر المتصفح؛ تطبيق الكاشير غير متاح حاليًا على iOS.','restricted');
add('audit-qoyod-locations','qoyod','قيود — إضافة المواقع والمستودعات','https://www.qoyod.com/en/knowledge-base/how-to-add-locations-and-warehouses-in-qoyod/','المواقع والمستودعات لها نفس الحد الترخيصي: Basic 1، Pro 3، Advanced 5؛ إضافي 40 شهريًا أو 480 سنويًا قبل الضريبة.','restricted');
add('audit-zoho-one-faq','zoho','Zoho One — التطبيقات غير المشمولة','https://www.zoho.com/one/applications/faq.html','Zoho ERP وRouteIQ وFSM وShifts ليست مشمولة في Zoho One. صفحة FAQ ليست دليلًا على شمول POS.');
add('audit-zoho-erp','zoho','Zoho ERP — تحديث التصنيع (سبتمبر 2026)','https://help.zoho.com/portal/en/community/topic/zoho-erp-product-updates-september-2026','Zoho ERP منتج منفصل يدعم التصنيع وأرقام الدفعات وFEFO؛ لم يثبت توفر اشتراك وتوطين سعودي صالح لهذا السيناريو.','restricted');
sources['scope-qhr'].url='https://www.qoyod.com/en/qhr/?cta_label=qhr-tpl-sick-leave-inline';
sources['scope-qhr'].linkCheck='restricted';
sources['scope-qhr'].note='الصفحة الرسمية تعرض 10 موظفين بـ1,800 سنويًا أو 1,200 في عرض محدود، قبل الضريبة؛ أكثر من 50 يتطلب عرض سعر. لا يوجد دفع شهري منشور.';
sources['q2-catalog'].url=sources['q2-mfg'].url;sources['q2-catalog'].title='قيود — دليل أوامر تصنيع المنتجات المجمعة';sources['q2-catalog'].note='الدليل يشرح تصنيع منتج مجمع بكميات خامات وموقع وحساب وسيط؛ لا يثبت MRP متقدمًا.';
sources['odoo-salla-price-2026'].note='TECFY: Standard 60 شهريًا أو 700 سنويًا، وAdvanced 200 شهريًا أو 2,400 سنويًا قبل الضريبة؛ الخطة الأعلى تضيف إنشاء طلب في سلة من أودو وتحديث حالة الطلب.';
sources['daftra-salla-price-2026'].note='إعلان متجر سلة يعرض 50 شهريًا أو 500 سنويًا قبل الضريبة ويذكر مزامنة المخزون؛ دليل دفترة الإجرائي ينفي مزامنة الأرصدة المستمرة في الاتجاهين.';
sources['qoyod-mfg'].note='صفحة تسويقية تذكر BOM والتكاليف وأوامر العمل؛ دليل الاستخدام يثبت أمر تصنيع منتج مجمع فقط.';
update('salla','daftra','B','دفترة + موصل سلة 50 شهريًا / 500 سنويًا؛ ربط الأرصدة يحتاج حلًا آخر','الفواتير المكتملة والمرتجعات تؤثر في مخزون دفترة. لا تُزامَن أرصدة المخزون تلقائيًا بين دفترة وسلة؛ نقل بيانات المنتج لا يساوي تحديث الرصيد بعد كل حركة.',['audit-daftra-salla','d2-salla-limit','daftra-salla-price-2026','d2-salla-orders']);
update('fefo','zoho','L','Zoho Inventory Enterprise — Early Access؛ تأكيد استحقاق One / Books','FEFO تلقائي معلن كإتاحة مبكرة لخطة Enterprise بطلب التفعيل من الدعم؛ لا نعتبره مشمولًا تلقائيًا في One أو Books Elite.',['z2-fefo','exec-zi-plans']);
update('weightedBarcode','zoho','L','Zoho POS — تأكيد نسخة السعودية','قراءة باركود الوزن موثقة في دليل نسخة الهند؛ الميزان المباشر موثق للسعودية، لكن قراءة ملصق الوزن بصيغته الحالية تحتاج اختبارًا في السعودية.',['z2-weight','z2-hw','zoho-pos-pricing']);
update('manufacturing','zoho','L','Inventory / Books Elite للتجميع؛ Zoho ERP أو حل شريك منفصل','Zoho Inventory يدعم التجميع لا MRP متكاملًا. Zoho ERP منتج منفصل غير مشمول في One؛ لم يثبت توافره وتسعيره للسعودية.',['z2-mfg-official','audit-zoho-one-faq','audit-zoho-erp','z2-mrp-add']);
update('mobilePOS','qoyod','A','QPOS — Android 7+ أو Windows عبر المتصفح','تطبيق الكاشير يدعم Android وSunmi؛ iOS غير متاح حاليًا حسب دليل قيود.',['audit-qoyod-pos','qoyod-scale']);
update('warehouses','qoyod','A','Pro (3 مواقع) أو Advanced (5 مواقع)','قيود يعتبر الموقع والمستودع ضمن الحد نفسه؛ ثلاثة مواقع مشمولة في Pro. الزيادة 40 شهريًا أو 480 سنويًا قبل الضريبة.',['audit-qoyod-locations','qoyod-pricing']);
update('mada','daftra','U','لا يوجد دليل على تكامل مباشر للجهاز البنكي','الدليل ينفي التكامل المباشر مع خدمة مدى؛ لا يكفي ذلك للحكم على كل جهاز بنكي متاح عبر وسيط آخر. تسجيل دفعة بطاقة يدويًا ليس تكاملًا.',['d2-mada']);
update('nativeAI','qoyod','L','Qoyod AI — إعداد الحساب ودعم المستخدم','AI يجهز اقتراحات الحسابات والضرائب والأصناف للحساب الجديد؛ ليس وكيلًا تشغيليًا عامًا.',['qoyod-ai']);
update('nativeAI','daftra','L','Daftra AI / AI Coins','استخراج بيانات المصروفات والإيصالات؛ لا دليل على منظومة وكلاء تشغيلية مكافئة لجميع الوظائف.',['daftra-native-ai','daftra-pricing']);
update('marketplace','odoo','A','Odoo Apps؛ الموديولات البرمجية تحتاج Odoo.sh أو استضافة خاصة','متجر تطبيقات رسمي؛ Odoo Online لا يتيح تثبيت موديولات Python الخارجية.',['odoo-marketplace','odoo-pricing']);
update('approvals','qoyod','L','صلاحيات واعتماد المعاملات — ليس Workflow عامًا','يمكن تقييد صلاحيات الفواتير واعتمادها؛ دليل المورد يوضح أن اعتماد القيود اليدوية ليس جزءًا من آلية الموافقة نفسها. QEnterprise يعلن محرك سير عمل منفصلًا.',['q2-roles','field-qoyod-delivery']);
for(const f of features){if(f.id==='zatca')f.label='دعم الفوترة الإلكترونية والربط مع ZATCA';for(const c of Object.values(f.cells)){c.sources=[...new Set([...c.sources,...(c.decisionSource?[c.decisionSource]:[])])];}}

// Replace a generic FAQ with the actual support article; preserve the verified link state.
sources['z2-mfg-limit']={...sources['z2-mfg-official'],title:'Zoho Inventory — حدود دعم التصنيع'};
const zohoApi=features.find(f=>f.id==='api').cells.zoho;
zohoApi.sources=[...new Set(['exec-zb-main',...zohoApi.sources])];
zohoApi.decisionSource='exec-zb-main';

add('audit-qoyod-price-conflict','qoyod','قيود — صفحة تسويقية لخدمات الشركات','https://www.qoyod.com/en/sectors/accounting-software-for-services/','تذكر الصفحة أسعارًا مخصصة؛ دليل الاستخدام المحدد ينفي قوائم أسعار لكل عميل في المنتج المحاسبي. لا يُحسم تعارض الوثيقتين دون تأكيد المورد.','restricted');
update('priceLists','qoyod','L','قيود المحاسبي — تأكيد مكتوب مطلوب','دليل الاستخدام ينفي قوائم أسعار مخصصة لكل عميل، بينما توجد إشارة تسويقية لأسعار مخصصة. نعتمد التحفظ ولا نفترض توافرها؛ تعديل سعر الفاتورة يدويًا ليس قائمة أسعار.',['q2-prices','q2-wholesale','audit-qoyod-price-conflict']);
