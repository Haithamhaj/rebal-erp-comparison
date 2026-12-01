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

// Odoo: feature-specific documentation, fetched by curl and read as text.
const od='https://www.odoo.com/documentation/19.0/applications/';
const odooDocs=[
 ['accounting','المحاسبة','finance/accounting.html','قيود وفواتير وتقارير مالية ومتابعة مدفوعات.','accounting collections'],
 ['expenses','المصروفات','finance/expenses.html','تسجيل المصروفات واعتمادها وترحيلها وتعويض الموظفين.','expenses'],
 ['crm','CRM','sales/crm.html','إدارة العملاء المحتملين والفرص ومسار المبيعات.','crm'],
 ['sales','المبيعات','sales/sales.html','دورة عروض الأسعار وأوامر البيع والتسليم والفوترة.','sales'],
 ['inventory','المخزون','inventory_and_mrp/inventory.html','توثيق إدارة المخزون والتخزين والاستلام والتسليم.','inventory'],
 ['purchase','المشتريات','inventory_and_mrp/purchase.html','طلبات عروض الأسعار وأوامر الشراء واتفاقات الموردين.','purchase'],
 ['barcode','الباركود','inventory_and_mrp/barcode.html','مسح باركود المنتجات وتتبع حركات المخزون.','barcode'],
 ['quality','الجودة','inventory_and_mrp/quality.html','فحوص جودة أثناء التصنيع وحركة المخزون ونقاط فحص وتنبيهات.','quality qualityOps mfgQuality'],
 ['maintenance','الصيانة','inventory_and_mrp/maintenance.html','طلبات صيانة المعدات وتقويم الصيانة.','maintenance mfgMaintenance'],
 ['employees','الموظفون','hr/employees.html','ملفات الموظفين والعقود والأقسام والمعدات.','employees'],
 ['fleet','الأسطول','hr/fleet.html','مركبات وعقود وخدمات وصيانة وتقارير تكاليف.','fleet'],
 ['approvals','الموافقات','hr/approvals.html','إنشاء طلبات ومراجعتها واعتمادها أو رفضها.','approvals'],
 ['documents','المستندات','productivity/documents.html','تخزين الملفات وتنظيمها ومشاركتها ضمن صلاحيات.','documents'],
 ['dashboards','لوحات المعلومات','productivity/dashboards.html','لوحات بيانات وجداول ورسوم مرتبطة ببيانات النظام.','dashboards'],
 ['manufacturing','التصنيع','inventory_and_mrp/manufacturing.html','تخطيط وجدولة أوامر التصنيع وربط تشغيل المصنع.','manufacturing rawFinished mfgOrders'],
 ['bom','قائمة المواد','inventory_and_mrp/manufacturing/basic_setup/bill_configuration.html','مكونات وكميات وعمليات تصنيع ضمن قائمة مواد المنتج.','bom mfgBom'],
 ['workcenters','مراكز العمل','inventory_and_mrp/manufacturing/advanced_configuration/using_work_centers.html','أوامر عمل ومراكز وتكاليف وطاقة وجدولة. يتطلب تفعيل Work Orders.','workCenters mfgCenters workOrders'],
 ['costing','تكلفة التصنيع','inventory_and_mrp/manufacturing/basic_setup/mo_costs.html','حساب التكلفة المتوقعة والفعلية للمواد والعمليات والعمل.','costing mfgCost'],
 ['planning','خطة الإنتاج الرئيسية','inventory_and_mrp/manufacturing/workflows/use_mps.html','تخطيط كميات التجديد وفق الطلب المتوقع؛ اقتراحات تحتاج اعتمادًا.','planning'],
 ['waste','هالك التصنيع','inventory_and_mrp/manufacturing/workflows/scrap_manufacturing.html','تسجيل هالك المكونات أو المنتجات وحركاته المخزنية.','waste mfgWaste'],
 ['traceability','تتبع التصنيع','inventory_and_mrp/manufacturing/workflows/manufacture_lots_serials.html','تتبع المنتج المصنع برقم دفعة أو رقم تسلسلي.','traceability'],
 ['units','وحدات القياس','inventory_and_mrp/inventory/product_management/configure/uom.html','وحدات مختلفة للصنف والتحويل بينها ضمن فئة القياس.','units'],
 ['lots','الصلاحية والدفعات','inventory_and_mrp/inventory/product_management/product_tracking/expiration_dates.html','تواريخ الصلاحية مرتبطة بتتبع الدفعات أو الأرقام التسلسلية.','lots'],
 ['fefo','الأقرب انتهاءً','inventory_and_mrp/inventory/shipping_receiving/removal_strategies/fefo.html','صرف وفق تاريخ الإزالة مع إعداد الدفعات والصلاحية.','fefo'],
 ['warehouses','المستودعات','inventory_and_mrp/inventory/warehouses_storage/inventory_management/warehouses.html','إنشاء مستودعات متعددة وتحريك المخزون بينها.','warehouses'],
 ['transfers','التحويل بين المستودعات','inventory_and_mrp/inventory/warehouses_storage/replenishment/resupply_warehouses.html','تجديد المخزون وتحويله بين مستودعات وفروع.','transfers'],
 ['counts','الجرد الدوري','inventory_and_mrp/inventory/warehouses_storage/inventory_management/cycle_counts.html','جرد دوري للمواقع؛ يتطلب تفعيل مواقع التخزين.','counts'],
 ['picking','الانتقاء المجمّع','inventory_and_mrp/inventory/shipping_receiving/picking_methods/batch.html','تجميع طلبات في قائمة انتقاء ثم فرزها للتسليم.','picking'],
 ['delivery','سندات التسليم','inventory_and_mrp/inventory/shipping_receiving/setup_configuration/print_on_validation.html','طباعة سندات التسليم والإرجاع والملصقات عند اعتماد العملية.','deliveryNotes'],
 ['weighted','أنماط باركود الوزن','inventory_and_mrp/barcode/operations/barcode_nomenclature.html','التوثيق يشرح باركود وزن EAN ونمطه القابل للضبط.','weightedBarcode'],
 ['analytic','الحسابات التحليلية','finance/accounting/reporting/analytic_accounting.html','توزيع التكاليف والإيرادات على حسابات تحليلية.','costCenters'],
];
for(const [id,title,path,note,rows] of odooDocs){add('odoo-'+id,'odoo',title,od+path,note,'verified','curl + قراءة النص');evidence(rows,'odoo','A','odoo-'+id,note);}
add('odoo-pos','odoo','Odoo POS — المتصفح والأجهزة',od+'sales/point_of_sale.html','نقطة بيع عبر المتصفح ومصممة لاستمرار العمل أثناء انقطاع مؤقت.','verified','curl + قراءة النص');
add('odoo-hardware','odoo','أجهزة POS المدعومة',od+'sales/point_of_sale/hardware_network.html','طابعات وماسحات ودرج نقدي وموازين؛ بعض الربط يحتاج IoT.','verified','curl + قراءة النص');
add('odoo-scale','odoo','الميزان المباشر',od+'sales/point_of_sale/hardware_network/scale.html','ربط الميزان يتطلب نظام IoT وطرازًا متوافقًا؛ الدليل يذكر Mettler Toledo Ariva S.','verified','curl + قراءة النص');
add('odoo-shop','odoo','طلبات البيع داخل POS',od+'sales/point_of_sale/shop.html','فتح أمر بيع أو عرض سعر داخل POS وتسوية كاملة أو جزئية.','verified','curl + قراءة النص');
add('odoo-dispatch','odoo','تجميع الشحنات للتوزيع',od+'inventory_and_mrp/inventory/shipping_receiving/setup_configuration/dispatch.html','توثيق إصدار 19: تجميع الحمولات والمركبات والأرصفة؛ يحتاج Fleet وتكامل Mapbox.','verified','curl + قراءة النص');
add('odoo-studio','odoo','Odoo Studio',od+'studio.html','تخصيص الحقول والنماذج والأتمتة دون برمجة. تثبيته على Standard ينقل الاشتراك إلى Custom.','verified','curl + قراءة النص');
add('odoo-api','odoo','External JSON-2 API','https://www.odoo.com/documentation/19.0/developer/misc/api/odoo.html','الـAPI الخارجي متاح على Custom فقط، وليس Standard أو One App Free.','verified','بحث رسمي؛ curl أعاد جسمًا فارغًا');
add('odoo-agents','odoo','وكلاء AI',od+'productivity/ai/agents.html','وكلاء داخل النظام يستخدمون مواضيع وأدوات ومصادر؛ إنشاء الوكلاء يتطلب تطبيق AI.','verified','curl + قراءة النص');
add('odoo-ai-keys','odoo','موفرو AI والمفاتيح',od+'productivity/ai/apikeys.html','OpenAI وGemini. مفاتيح خاصة مطلوبة لـOdoo.sh والمحلي، واختيارية على Online؛ رسوم المزوّد محتملة.','verified','curl + قراءة النص');
Object.assign(sources['odoo-pricing'],{verification:'verified',method:'curl + قراءة النص',note:'تحقق المحتوى عبر curl بعد تعذر الويب: Custom وStandard، خصم أول ١٢ شهرًا، وOdoo.sh مستثنى. القيم في الحاسبة مرجع دولاري؛ العرض الإقليمي يحتاج تأكيدًا.'});
evidence('pos browserPOS mobilePOS','odoo','A','odoo-pos','POS يعمل في المتصفح وعلى أجهزة مختلفة؛ ملاءمة الهاتف لشاشة البيع لم تُختبر.');
evidence('offlinePOS','odoo','P','odoo-pos','يستمر أثناء انقطاع مؤقت بعد تهيئة الجلسة. الدفع الإلكتروني والأجهزة والمزامنة تحتاج تجربة.');
evidence('devices','odoo','P','odoo-hardware','دعم أصناف الأجهزة موثق؛ راجع الطراز وطريقة الاتصال وحاجة IoT.');
evidence('scaleDevice','odoo','P','odoo-scale','توصيل مباشر للميزان عبر IoT؛ تكلفة الأجهزة والربط خارج السيناريو.');
evidence('preSales','odoo','A','odoo-shop','يمكن استدعاء أوامر البيع والعروض داخل نقطة البيع.');
evidence('dispatch','odoo','P','odoo-dispatch','تجميع الحمولات موثق في إصدار 19؛ يحتاج Fleet وMapbox وإعدادات إضافية.');
evidence('routes','odoo','P','odoo-dispatch','أدوات توزيع وخريطة؛ لا يكفي ذلك لإثبات تحسين المسارات تلقائيًا.');
evidence('api','odoo','P','odoo-api','متاح في Custom فقط. Standard لا يتيح اتصالًا خارجيًا يبدأ طلبات إلى Odoo.');
evidence('noCode','odoo','P','odoo-studio','Studio يتيح تخصيصًا دون برمجة ضمن Custom.');
evidence('nativeAI','odoo','P','odoo-agents odoo-pricing','AI مدمج في واجهة النظام؛ الوكلاء والتخصيص مشروطان بالتطبيق والخطة. المحرك من مزوّد خارجي.');
evidence('externalAI','odoo','P','odoo-ai-keys odoo-api','ربط OpenAI/Gemini موثق. قد توجد رسوم استهلاك؛ مفاتيحك مطلوبة للاستضافة المحلية وOdoo.sh.');
evidence('hosting','odoo','A','odoo-pricing','Standard على Online؛ Custom يتيح Online أو Odoo.sh أو استضافة محلية. Odoo.sh بسعر منفصل.');
evidence('tenUsers','odoo','P','odoo-pricing','تسعير حسب تعريف المستخدم في العقد؛ ثبّت فئات موظفي POS والمستخدمين الخفيفين قبل الشراء.');
evidence('branchProfit','odoo','P','odoo-analytic','توزيع تحليلي للتكلفة والإيراد متاح؛ ربحية الفرع تعتمد على تصميم الحسابات والتوزيع.');
evidence('posEase','odoo','P','odoo-pos odoo-shop','تقدير غير مختبر: المتصفح وفتح أوامر البيع مؤشرات عملية؛ مرونة الإعداد قد تتطلب تدريبًا.');

// Zoho: app inclusion is separate from entitlement and local billing.
add('zoho-one-pricing','zoho','Zoho One — شروط الترخيص','https://www.zoho.com/one/pricing/faq.html','Flexible يتيح عددًا مختارًا؛ All Employee يلزم ترخيص جميع الموظفين. الأرقام السعودية لم تظهر في النص المتاح.');
add('zoho-one-details','zoho','Zoho One — تفاصيل التطبيقات','https://www.zoho.com/one/plan-details.html','تسرد الخطة CRM وPeople وWorkDrive وCreator وميزات Zia؛ الحدود تختلف حسب التطبيق والمنطقة.','verified','الويب + curl؛ تحويل للنسخة العربية');
add('zoho-books','zoho','Zoho Books — خطة السعودية','https://www.zoho.com/sa/books/pricing/','فواتير ومصروفات وقيود ومشتريات وموافقات؛ القدرات تعتمد على الخطة. الأسعار المنفردة ليست بديلًا تلقائيًا لترخيص One.');
add('zoho-assemblies','zoho','Zoho Inventory — Assemblies','https://www.zoho.com/sa/inventory/help/items/assemblies.html','استهلاك أصناف وخدمات وتجميعها في صنف نهائي. لا يثبت وحده نظام تخطيط ومراكز عمل متكاملًا.','verified','curl؛ تحول الرابط الأمريكي إلى السعودية');
add('zoho-zia','zoho','Zia في Zoho One','https://www.zoho.com/one/plan-details.html?prd=zcreator','تذكر الخطة Zia وخدمات AI ومفاتيح خارجية في تطبيقات محددة؛ التوافر يختلف حسب التطبيق ومركز البيانات.');
add('zoho-marketplace','zoho','Marketplace for Zoho One','https://www.zoho.com/one/whats-new.html','إضافات جهات خارجية وتطبيقات Creator ضمن Marketplace؛ الإضافة قد تكون باشتراك منفصل.');
evidence('accounting expenses','zoho','A','zoho-books','قدرة موثقة في Books؛ راجع حدود النسخة التي يتضمنها One.');
evidence('approvals preSales','zoho','P','zoho-books','موثق ضمن Professional وما فوق في Books؛ يلزم تثبيت استحقاق One.');
evidence('crm employees documents','zoho','A','zoho-one-details','تطبيق متخصص داخل المنظومة؛ حدود الاستخدام تختلف حسب التطبيق.');
evidence('manufacturing rawFinished bom mfgBom mfgOrders','zoho','P','zoho-assemblies','تجميع مكونات وخدمات موثق؛ ليس إثباتًا لتصنيع متكامل.');
evidence('nativeAI','zoho','P','zoho-zia','Zia مدمج في تطبيقات محددة. لا يعني ذلك إتاحة كل ميزات AI لكل مستخدم أو منطقة.');
evidence('externalAI','zoho','P','zoho-zia','بعض التطبيقات تدعم مفاتيح مزوّدي AI خارجية؛ الرسوم ونطاق التطبيق يحتاجان تأكيدًا.');
evidence('marketplace','zoho','A','zoho-marketplace','متجر إضافات موثق؛ ترخيص الإضافات مستقل بحسب الناشر.');
evidence('noCode','zoho','P','zoho-one-details','Creator وأدوات تخصيص متاحة؛ بناء تطبيق جديد ليس حل تصنيع جاهزًا مشمولًا بلا تكلفة.');
evidence('deliveryNotes','zoho','A','zoho-books','سندات التسليم مدرجة في Books؛ يلزم ضبط المسار التشغيلي.');
evidence('posEase','zoho','P','zoho-pos-features','تقدير غير مختبر: تطبيقات أجهزة وتعليق واسترجاع فواتير؛ تنقل البيانات بين التطبيقات يحتاج اختبارًا.');

// Qoyod: official module descriptions and release-level evidence.
Object.assign(sources['qoyod-pricing'],{note:'مرجع معنّون 2025: المتقدمة ٣٧٩٫٥ شهريًا و٣٧٩٥ سنويًا شامل الضريبة؛ يعادل ٣٣٠/٣٣٠٠ قبلها. ٥ مستخدمين و٥ مواقع. العروض المؤقتة غير مطبقة.'});
add('qoyod-pos-users','qoyod','إضافة مستخدمي POS','https://www.qoyod.com/en/knowledge-base/how-to-add-and-activate-pos-users-in-qoyod-set-locations-per/','٥٠ ر.س شهريًا أو ٦٠٠ سنويًا قبل الضريبة للمستخدم؛ يشمل استخدام الموقع وتطبيق POS.');
add('qoyod-pos','qoyod','نظام نقاط البيع والاشتراك','https://www.qoyod.com/en/knowledge-base/qoyod-point-of-sale-system-and-subscription-pricing/','دليل POS والاشتراك؛ إثبات وجود المنتج لا يثبت نوع كل جهاز أو طريقة الربط بمدى.');
add('qoyod-scale','qoyod','تحديث POS — باركود الميزان','https://www.qoyod.com/en/releases/pos-sales-screen/','تحديث ٥ أكتوبر ٢٠٢٦: أول ٧ أرقام للصنف، يليها الوزن/الكمية حتى ٣ منازل؛ للويب وAndroid.');
add('qoyod-api','qoyod','Qoyod API — التوثيق','https://apidoc.qoyod.com/','واجهة v2 بموارد محاسبية ومخزون وطلبات وفواتير، مع مصادقة API-KEY.');
add('qoyod-api-terms','qoyod','API — نطاق وشروط الاستخدام','https://www.qoyod.com/en/api-integrations/','١٩ موردًا؛ API دون رسم إضافي للمشتركين بالخطط المدفوعة وفق الاستخدام العادل.');
add('qoyod-ai','qoyod','Qoyod AI — إعداد الحساب','https://www.qoyod.com/en/qoyod-ai/','يقترح إعدادات أولية للحساب يراجعها المستخدم؛ متاح للحسابات الجديدة. لا يثبت مساعد تشغيل عام.');
add('qoyod-market','qoyod','سوق تكاملات قيود','https://www.qoyod.com/en/marketplace/','تكاملات جاهزة؛ يصف Claude عبر Zapier لمعالجة نص فواتير الموردين.');
add('qoyod-mfg','qoyod','المحاسبة الصناعية','https://www.qoyod.com/en/sectors/accounting-software-for-manufacturing/','وصف رسمي لـBOM وأوامر العمل وتكلفة الخام والعمالة والمصاريف غير المباشرة؛ لم يُختبر.');
add('qoyod-crm','qoyod','Qoyod CRM','https://www.qoyod.com/en/qcrm/','إدارة الفرص والعروض وتحويلها لفاتورة؛ يعمل متصلًا بقيود أو مستقلًا.');
add('qoyod-hr','qoyod','Qoyod HR','https://www.qoyod.com/en/qhr/','منتج مستقل باشتراك مستقل للموظفين والعقود والحضور والرواتب.');
evidence('accounting inventory purchase sales counts transfers expenses','qoyod','A','qoyod-pricing','الميزة مذكورة في تفاصيل المتقدمة. راجع العقد الحالي وحدوده.');
evidence('manufacturing rawFinished mfgOrders','qoyod','P','qoyod-pricing qoyod-mfg','أوامر تصنيع موثقة؛ عمق التشغيل وإتاحته ضمن الاشتراك الحالي يحتاجان عرضًا عمليًا.');
evidence('bom mfgBom costing mfgCost','qoyod','P','qoyod-mfg','الصفحة تصف BOM وتكاليف الخام والعمل والتشغيل؛ نطاق الخطة والتنفيذ لم يُثبتا.');
evidence('workOrders','qoyod','P','qoyod-mfg','ذُكرت أوامر عمل؛ لم تثبت تفاصيل محطات التشغيل والطاقة.');
evidence('pos','qoyod','P','qoyod-pos-users','منتج متاح باشتراك إضافي لكل مستخدم POS.');
evidence('barcode weightedBarcode browserPOS','qoyod','A','qoyod-scale','القدرة موثقة في تحديث شاشة البيع للويب. باركود الميزان ليس ربطًا مباشرًا بالميزان.');
evidence('mobilePOS','qoyod','P','qoyod-scale','تطبيق Android موثق؛ توافر iOS والأجهزة المحددة لم يُثبت هنا.');
evidence('units','qoyod','P','qoyod-pricing qoyod-scale','تحويل وحدات وبيع بأكثر من وحدة موثق؛ كجم/جرام والدقة المطلوبة تحتاج تجربة.');
evidence('branches warehouses tenUsers','qoyod','P','qoyod-pricing qoyod-pos-users','٥ مواقع أساسية وإضافات مستخدمين؛ المستودعات ليست بالضرورة مساوية للمواقع في الترخيص.');
evidence('api','qoyod','A','qoyod-api qoyod-api-terms','API موثق؛ ١٩ نوع مورد ضمن الخطط المدفوعة وفق الاستخدام العادل.');
evidence('nativeAI','qoyod','P','qoyod-ai','AI لإعداد الحساب الجديد؛ لا دليل هنا على مساعد عام لإدارة جميع العمليات.');
evidence('externalAI','qoyod','P','qoyod-market qoyod-api','تكامل AI خارجي عبر Zapier موثق؛ الرسوم الخارجية منفصلة. وجود API وحده لا يثبت AI مدمجًا.');
evidence('marketplace','qoyod','A','qoyod-market','سوق تكاملات رسمي؛ لكل تكامل شروطه.');
evidence('crm','qoyod','P','qoyod-crm','منتج CRM موثق؛ تضمينه في اشتراك المحاسبة غير مؤكد.');
evidence('employees','qoyod','P','qoyod-hr','Qoyod HR باشتراك مستقل غير محسوب في الحاسبة.');
evidence('posEase','qoyod','P','qoyod-scale','تقدير غير مختبر: شبكة منتجات وتحذير مخزون وقراءة وزن؛ يلزم قياس سرعة الكاشير فعليًا.');

// Daftra: distinguish native expense AI, external MCP, and API.
Object.assign(sources['daftra-pricing'],{method:'الويب + curl؛ قراءة القيم الشهرية والسنوية',note:'الشاملة ٣٢٠ شهريًا / ٢٧٠٠ سنويًا. المستخدم الإضافي ٣٥ / ٢٦٫٢٥ مكافئ شهري، والفرع ١٩٥ / ١٥٥. POS دون اتصال: جهاز مشمول وإضافة ٤٨٫٧٥ / ٣٧٫٥ شهريًا مكافئًا. حدود المستخدم الأساسي والمستودعات تحتاج تثبيتًا.'});
add('daftra-pos','daftra','POS والأجهزة','https://www.daftra.com/en/pos/','تذكر صفحة المنتج الماسح والطابعة والدرج والميزان والجوال؛ يلزم تأكيد الطراز وبروتوكول الوزن.');
add('daftra-offline','daftra','POS في المتصفح والتطبيق','https://docs.daftra.com/en/tutorial/pos-online-and-offline/','المتصفح يحتاج الإنترنت لإتمام البيع. تطبيق Windows وتطبيق الجوال يدعمان البيع ثم المزامنة، مع حدود للأجهزة.','verified','curl + قراءة النص');
add('daftra-bom','daftra','قائمة المواد BOM','https://docs.daftra.com/en/user_manual/bill-of-materials-bom/','خامات وكميات وعمليات ومحطات ومصروفات وهالك ضمن BOM.','verified','الويب + curl');
add('daftra-mfg','daftra','أوامر التصنيع','https://docs.daftra.com/en/user_manual/manufacturing-orders-guide/','أوامر تصنيع وصرف خامات واستلام منتج نهائي وتقارير تكلفة.','verified','curl + قراءة النص');
add('daftra-planning','daftra','خطط الإنتاج','https://docs.daftra.com/en/user_manual/production-plans-guide/','دليل إنشاء خطة إنتاج وربطها بأوامر التصنيع؛ جدولة الطاقة التفصيلية تحتاج تحققًا.');
add('daftra-accounting','daftra','المحاسبة العربية','https://www.daftra.com/برنامج-الحسابات-العربي/','محاسبة سحابية وواجهة عربية وقيود وتقارير ومصروفات ومراكز تكلفة.');
add('daftra-inventory','daftra','المخزون والمستودعات','https://www.daftra.com/برنامج-المخازن-وإدارة-المستودعات/','منتجات ووحدات وقوائم أسعار وتتبع بالدفعات والصلاحية عبر المستودعات.');
add('daftra-purchase','daftra','المشتريات','https://www.daftra.com/المشتريات/','فواتير شراء وموردون وأذون مخزنية وتقارير مشتريات ومدفوعات.');
add('daftra-hr','daftra','الموارد البشرية','https://www.daftra.com/برنامج-إدارة-الموارد-البشرية/','ملفات وعقود وحضور ورواتب وإجازات، مع دعم العربية والإنجليزية.');
add('daftra-crm','daftra','متابعة العملاء','https://www.daftra.com/برنامج-متابعة-العملاء/','متابعة العملاء والصفقات وأرصدة العملاء والمدفوعات.');
add('daftra-api','daftra','Daftra API — البداية','https://docs.daftara.dev/','توثيق REST API رسمي مرتبط من صفحة دفترة. تحقق من الصلاحيات وحدود الخطة.','verified','الويب + curl');
add('daftra-developer','daftra','تطوير الإضافات والسوق','https://developers.daftra.com/','واجهات وأحداث وإضافات قابلة للنشر في متجر دفترة؛ ليست كل الإضافات مجانية.');
add('daftra-native-ai','daftra','مسح المصروفات بالذكاء الاصطناعي','https://www.daftra.com/تطبيق-تسجيل-المصروفات-السريع/','تطبيق من دفترة يستخرج بيانات المصروف والضريبة والإيصالات.');
add('daftra-mcp','daftra','إعداد موصل الذكاء الاصطناعي MCP','https://docs.daftra.com/tutorial/صفحةربط-دفترة-بموصل-الذكاء-الاصطناعي/','ربط مساعد خارجي بصلاحيات المستخدم عبر OAuth. دليل الصفحة يذكر أن دعم Gemini لم يكتمل.');
add('daftra-mcp-fees','daftra','تكلفة موصل الذكاء الاصطناعي','https://docs.daftra.com/faq/هل-ربط-الذكاء-الاصطناعي-بدفترة-مجاني؟/','الربط مجاني من جهة دفترة؛ اشتراك المساعد الخارجي وشروطه منفصلة.');
evidence('accounting expenses dashboards costCenters','daftra','A','daftra-accounting','موثق في وصف المحاسبة الرسمي؛ إعداد التقارير يتطلب ضبط الحسابات.');
evidence('arabic','daftra','P','daftra-accounting daftra-hr','دعم العربية معلن صراحة؛ اكتمال RTL في كل شاشة وجهاز لم يُختبر.');
evidence('hosting','daftra','A','daftra-accounting','خدمة سحابية موثقة؛ لم يثبت خيار استضافة محلية.');
evidence('inventory lots priceLists','daftra','A','daftra-inventory','الميزة مذكورة في وصف إدارة المخزون الرسمي.');
evidence('warehouses units','daftra','P','daftra-inventory','مستودعات ووحدات متعددة موثقة؛ حد الاشتراك وتحويل كجم/جرام بحاجة لتثبيت.');
evidence('purchase','daftra','A','daftra-purchase','دورة مشتريات وموردين موثقة.');
evidence('employees','daftra','A','daftra-hr','الموارد البشرية موثقة؛ ملاءمة الرواتب المحلية تحتاج اختبارًا.');
evidence('crm collections','daftra','A','daftra-crm','متابعة عملاء ومدفوعات وأرصدة موثقة.');
evidence('pos barcode sales','daftra','A','daftra-pos','شاشة بيع ومبيعات بالباركود موثقة.');
evidence('devices scaleDevice','daftra','P','daftra-pos','أصناف الأجهزة معلنة؛ التوافق المباشر لكل ميزان وطابعة يحتاج تجربة.');
evidence('weightedBarcode','daftra','U','daftra-pos','الصفحة التي أمكن قراءتها تثبت وجود دعم للميزان والباركود، لكنها لا تشرح صيغة باركود الوزن تحديدًا.');
evidence('browserPOS mobilePOS','daftra','A','daftra-offline','مسارا المتصفح وتطبيق الجوال موثقان؛ لم يجر اختبار عملي.');
evidence('offlinePOS','daftra','P','daftra-offline daftra-pricing','إتمام البيع دون اتصال في التطبيقات؛ المتصفح لا يُتم الدفع دون إنترنت. الأجهزة الإضافية برسوم.');
evidence('manufacturing rawFinished mfgOrders','daftra','A','daftra-mfg','أمر تصنيع يصرف الخامات ويضيف المنتج النهائي عند الإنهاء.');
evidence('bom mfgBom workCenters mfgCenters workOrders costing mfgCost waste mfgWaste','daftra','A','daftra-bom','BOM تتضمن الخامات والعمليات والمحطات والمصروفات والهالك.');
evidence('planning','daftra','P','daftra-planning','خطط إنتاج موثقة؛ تخطيط الطاقة المتقدم لم يُثبت.');
evidence('api','daftra','P','daftra-api','API موثق؛ إتاحته وحدوده في الاشتراك السعودي تحتاج تأكيدًا.');
evidence('marketplace','daftra','A','daftra-developer','سوق إضافات رسمي وتطوير تطبيقات؛ الرسوم حسب الناشر.');
evidence('nativeAI','daftra','P','daftra-native-ai daftra-pricing','مسح مصروفات بالذكاء الاصطناعي ضمن منتج دفترة. رصيد AIC والاستهلاك قد يضيفان تكلفة.');
evidence('externalAI','daftra','P','daftra-mcp daftra-mcp-fees','موصل MCP رسمي لمساعد خارجي، بصلاحيات المستخدم. لا رسوم ربط من دفترة؛ تكلفة المساعد منفصلة. Gemini غير مكتمل وفق الدليل.');
evidence('branches tenUsers','daftra','P','daftra-pricing','توسعة فروع ومستخدمين مدفوعة؛ عدد المشمولين في السيناريو افتراض يحتاج عقدًا.');
evidence('posEase','daftra','P','daftra-pos daftra-offline','تقدير غير مختبر: بيع وإرجاع وأجهزة متعددة؛ يجب اختيار التطبيق المناسب إذا كان انقطاع الإنترنت متوقعًا.');

// Listings are official Salla marketplace evidence, not vendor-built integrations.
add('odoo-salla','odoo','سلة — موصل TECFY','https://apps.salla.sa/en/app/1975863469','تطبيق طرف ثالث في متجر سلة الرسمي: Standard بـ٦٠ شهريًا أو ٧٠٠ سنويًا قبل الضريبة.');
add('zoho-salla','zoho','سلة — Zoho Books','https://apps.salla.sa/ar/app/321743738','صفحة رسمية تعرض تثبيتًا مجانيًا. لا يثبت ذلك مجانية الاشتراك أو الربط المستمر.');
add('qoyod-salla','qoyod','سلة — رابط التقرير الأولي','https://apps.salla.sa/ar/app/1732341478','أعاد الرابط 404؛ لم يُثبت محتوى التطبيق من هذا الرابط.','blocked');
add('daftra-salla','daftra','سلة — رابط التقرير الأولي','https://apps.salla.sa/ar/app/851057819','أعاد الرابط 403؛ سعر ٥٠٠ سنويًا مرجع أولي غير متحقق.','blocked');
evidence('salla','odoo','P','odoo-salla odoo-api','موصل طرف ثالث برسوم. توافق الخطة وAPI ونطاق المزامنة يحتاج تأكيدًا.');
evidence('salla','zoho','P','zoho-salla','تثبيت مجاني موثق؛ السعر المستمر ونطاق المزامنة غير مؤكدين.');
evidence('salla','qoyod','P','qoyod-market qoyod-salla','سوق قيود يذكر تكامل سلة؛ رابط سلة الأولي غير متاح. الرسوم غير مؤكدة.');
evidence('salla','daftra','U','daftra-salla','تعذر تحقق صفحة التطبيق. لا يُعتمد السعر الأولي كعرض صالح.');

add('odoo-byproducts','odoo','المنتجات الثانوية','https://www.odoo.com/documentation/19.0/applications/inventory_and_mrp/manufacturing/workflows/byproducts.html','تتبع نواتج التصنيع الثانوية وكمياتها من قائمة المواد.','verified','curl + قراءة النص');
evidence('mfgWaste','odoo','A','odoo-waste odoo-byproducts','تسجيل الهالك وتتبع المنتجات الثانوية موثقان؛ لكل منهما إعداد مستقل.');
add('odoo-marketplace','odoo','متجر تطبيقات Odoo لإصدار 19','https://apps.odoo.com/apps/modules?series=19.0','متجر رسمي يتضمن إضافات من Odoo ومن أطراف أخرى، مجانية ومدفوعة.');
evidence('marketplace','odoo','P','odoo-marketplace odoo-pricing','إضافات متاحة؛ الوحدات البرمجية المخصصة تحتاج استضافة تسمح بها، عادة Odoo.sh أو محلية.');
add('daftra-weighted','daftra','باركود المنتج وباركود الأوزان','https://docs.daftra.com/tutorial/باركود-المنتج-الخدمة/','دليل صريح لقراءة الوزن المشفر في الباركود؛ يدعم دمج القراءة أو فصلها في سطر على POS الويب والجوال.','verified','بحث رسمي + قراءة النص');
evidence('weightedBarcode','daftra','A','daftra-weighted','باركود الوزن موثق بعد تفعيل الإعداد. لا يعني توصيل الميزان مباشرة أو اعتماد كل صيغة جهاز.');
Object.assign(sources['daftra-planning'],{method:'curl + قراءة النص',note:'ربط فاتورة أو أمر بيع بقائمة مواد، ثم توليد أوامر تصنيع. تواريخ بدء وانتهاء؛ جدولة الطاقة التفصيلية غير مثبتة.'});
Object.assign(sources['daftra-mcp-fees'],{method:'بحث رسمي + قراءة نص FAQ'});
Object.assign(sources['qoyod-pricing'],{note:'مرجع معنّون 2025: المتقدمة تعادل ٣٣٠/٣٣٠٠ قبل الضريبة، ٥ مستخدمين و٥ مواقع. الإضافي ٢٠/٢٤٠ وPOS ‏٥٠/٦٠٠. العروض المؤقتة غير مطبقة.'});
add('zoho-books-comparison','zoho','Zoho Books — سندات التسليم','https://www.zoho.com/sa/books/pricing/pricing-comparison.html','جدول الخطط يدرج Delivery Challans ضمن ميزات المبيعات.');
evidence('deliveryNotes','zoho','A','zoho-books-comparison','سندات التسليم مدرجة؛ يلزم ضبط المسار التشغيلي.');
evidence('costing mfgCost','daftra','P','daftra-bom daftra-mfg','محطات تشغيل ومصروفات وتكلفة أمر موثقة؛ توزيع العمالة التفصيلي يحتاج إعدادًا واختبارًا.');
evidence('mfgWaste','daftra','P','daftra-bom','الهالك وتسعيره في BOM موثقان؛ فصل المنتجات الثانوية واسترداد قيمتها يحتاج تأكيدًا.');
