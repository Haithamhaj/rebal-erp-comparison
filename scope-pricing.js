// Compare the same requested functional scope; never turn missing coverage into zero.
import {calculate,defaults,rates} from './pricing.js';
import {modules} from './data.js';
export const scopeDefaults={routeUsers:2,crmUsers:10,expenseUsers:10,reportUsers:10,documentUsers:10,hrOnlyUsers:0,qhrPromo:false,integratedMada:false,driverStandalone:false};
export const scopeRateDefaults={
 zohoCrmMonthly:128,zohoCrmYearlyMonthly:84,zohoPeopleMonthly:9,zohoPeopleYearlyMonthly:7,
 zohoExpenseMonthly:18,zohoExpenseYearlyMonthly:11,zohoAnalyticsMonthly:219,zohoAnalyticsYearlyMonthly:175,zohoAnalyticsUserMonthly:29,zohoAnalyticsUserYearlyMonthly:23.2,
 zohoWorkDriveMonthly:22,zohoWorkDriveYearlyMonthly:16,zohoRouteMonthly:70,zohoRouteYearlyMonthly:50,
 qoyodHrYearly:180,qoyodHrOfferYearly:120,daftraHrMonthly:11.25,daftraHrYearlyMonthly:8.25
};
const baseSources={odoo:'odoo-pricing',zoho:'zoho-one-pricing',qoyod:'qoyod-live-2026',daftra:'daftra-pricing'};
const round=n=>Math.round((n+Number.EPSILON)*100)/100;
const nsum=(arr,key)=>arr.reduce((n,r)=>n+(typeof r[key]==='number'?r[key]:0),0);
const calcMul=(n,qty)=>n===null?null:n*qty;
export function compareScope(input={},required=modules.map(m=>m[0]),overrides={},quoteInputs={},scopeRates={}){
 const s={...defaults,...scopeDefaults,...input}, selected=new Set(required),has=(...keys)=>keys.some(k=>selected.has(k)), rr={...scopeRateDefaults,...scopeRates}, errors=[];
 const needsPOS=has('pos'),needsSalla=has('integration')||s.salla;
 for(const k of ['routeUsers','crmUsers','expenseUsers','reportUsers','documentUsers','hrOnlyUsers']){
  if(!Number.isInteger(s[k])||s[k]<(k==='hrOnlyUsers'?0:1)|| (k!=='hrOnlyUsers'&&s[k]>s.users))errors.push('عدد المستخدمين في التطبيقات الإضافية يجب أن يكون صحيحًا ولا يتجاوز إجمالي مستخدمي النظام.');
 }
 if(s.zohoPlan==='books'&&has('delivery')&&s.crmUsers<s.routeUsers)errors.push('مستخدمو CRM لا يقلون عن مستخدمي RouteIQ لأن التطبيق مرتبط به.');
 if(s.hrOnlyUsers>s.employees)errors.push('موظفو HR فقط لا يتجاوزون إجمالي الموظفين.');
 if(!selected.size)errors.push('اختر وحدة واحدة على الأقل لتحديد نطاق المقارنة.');
 if(errors.length)return {errors,vendors:[]};
 const base=calculate({...s,vat:false,salla:false,posUsers:needsPOS?s.posUsers:0,offlineDevices:needsPOS?s.offlineDevices:0,implementation:'',extraMonthly:'',extraAnnual:''},overrides);
 if(base.errors.length)return base;
 const r={...rates,...overrides};
 const by=Object.fromEntries(base.vendors.map(p=>[p.id,{id:p.id,lines:[],included:[],notes:[],gaps:[],warnings:p.warnings}]));
 const q=(id,key,kind,label,mods,source,comment,monthly=null,annual=null)=>{
  if(!mods.some(k=>selected.has(k))&&mods.length)return;
  const val=quoteInputs[id+':'+key]||{};
  const get=(k,def)=>val[k]===undefined||val[k]===''?def:(Number.isFinite(+val[k])&&+val[k]>=0?+val[k]:def);
  const m=get('monthly',monthly),a=get('annual',annual);
  by[id].lines.push({key,kind,label,modules:mods,source,comment,monthly:m,annual:a,editable:kind!=='base',overridden:val.monthly!==undefined&&val.monthly!==''||val.annual!==undefined&&val.annual!==''});
 };
 const add=(id,key,label,mods,source,comment,m,a)=>q(id,key,'addon',label,mods,source,comment,m,a);
 const quote=(id,key,label,mods,source,comment)=>q(id,key,'quote',label,mods,source,comment);
 const gap=(id,label,mods,source,comment)=>{if(!mods.some(k=>selected.has(k))&&mods.length)return;by[id].gaps.push({label,modules:mods,source,comment});};
 const inc=(id,label,mods,source,comment='')=>{const on=mods.filter(k=>selected.has(k));if(on.length)by[id].included.push({label,modules:on,source,comment});};
 for(const v of base.vendors){
  let rows=v.lines;
  if(v.id==='zoho'&&!needsPOS)rows=rows.filter(x=>!/^Zoho POS|مستخدم POS إضافي|جهاز POS إضافي/.test(x.label));
  for(let i=0;i<rows.length;i++){const l=rows[i];by[v.id].lines.push({...l,key:'base'+i,kind:'base',source:v.id==='zoho'&&/POS/.test(l.label)?'zoho-pos-pricing':v.id==='zoho'&&s.zohoPlan==='books'?'zoho-books-price-2026':baseSources[v.id],comment:'ترخيص أساسي وإضافات العدد والمواقع',modules:[],editable:false});}
 }
 // Odoo: all native apps covered by the Enterprise subscription; Custom is needed for external API/Studio.
 inc('odoo','Accounting · Sales · Purchase · Inventory · POS · Barcode',['accounting','sales','purchase','inventory','pos','barcode'],'odoo-pricing','جميعها ضمن Enterprise.');
 inc('odoo','Manufacturing (MRP) · Quality · Maintenance',['manufacturing','quality','maintenance'],'odoo-pricing','تصنيع متكامل ومراقبة جودة وصيانة؛ لا اشتراك موديول منفصل.');
 inc('odoo','Sales · Inventory · Dispatch Management · Fleet',['presales','delivery','fleet'],'field-odoo-dispatch','وظائف المندوب والتسليم العادي ضمن الاشتراك.');
 inc('odoo','CRM · Employees · Expenses · Dashboards · Approvals · Documents',['crm','employees','expenses','dashboards','approvals','documents'],'odoo-pricing');
 if(s.odooPlan==='custom')inc('odoo','External API · Studio · Agentic AI',['integration','technology'],'odoo-pricing','إتاحة التقنية؛ استهلاك AI والتطوير الخارجي ليسا اشتراكًا أصليًا.');
 else gap('odoo','Standard لا يحقق التكامل والتخصيص المطلوب',['integration','technology'],'odoo-pricing','يلزم الترقية إلى Custom للوصول إلى External API وStudio؛ Standard مرجع أقل نطاقًا فقط.');
 if(needsSalla){
  if(s.odooPlan==='custom')add('odoo','salla','موصل سلة TECFY (أو بديل متوافق)',[],'odoo-salla-price-2026','الاشتراك المرجعي للموصل؛ تحقق من عمله عبر API على Online.',r.odooSallaMonthly,r.odooSallaAnnual);
  else gap('odoo','تكامل سلة غير مغطى بخطة Standard',[],'odoo-pricing','الربط المقارن يحتاج Custom؛ لم نضف رسوم موصل لا يمكن تشغيله وفق هذا السيناريو.');
 }
 if(needsSalla&&s.odooPlan==='custom')by.odoo.notes.push('موصل سلة مسعّر استرشاديًا؛ اختبار مزامنة المخزون والفواتير وتوافق Online مطلوب قبل الاعتماد.');
 if(has('delivery'))by.odoo.notes.push('الخرائط المتقدمة تعتمد على Mapbox؛ رسوم الاستخدام المحتملة خارج السعر، والتسليم العادي لا يحتاج تطبيق سائق مستقل.');
 // Zoho: either One for the broad suite, or individual paid apps for the same selections.
 inc('zoho',s.zohoPlan==='books'?'Books Elite — المحاسبة والمخزون والمشتريات والمبيعات':'Zoho One Standard — Books + Inventory + CRM + People + Expense + Analytics + WorkDrive + Creator',['accounting','inventory','purchase','sales','presales','barcode',...(s.zohoPlan==='books'?['approvals']:['crm','employees','expenses','dashboards','approvals','documents','technology'])],s.zohoPlan==='books'?'zoho-books-price-2026':'scope-zoho-one-details','الخصائص والحدود تختلف حسب التطبيق.');
 if(needsPOS)inc('zoho','Zoho POS — مدفوع ضمن سطور الترخيص',['pos'],'zoho-pos-pricing','موقعان؛ سعر النسخة السعودية قد يختلف حسب العملة. لم نفترض أن POS مشمول في One.');
 if(s.zohoPlan==='books'){
  if(has('crm','delivery'))add('zoho','crm','Zoho CRM Professional — '+s.crmUsers+' مستخدمين',['crm','delivery'],'scope-zoho-crm','مطلوب أيضًا لـ RouteIQ؛ يحسب مرة واحدة.',calcMul(rr.zohoCrmMonthly,s.crmUsers),calcMul(rr.zohoCrmYearlyMonthly,s.crmUsers*12));
  if(has('employees'))add('zoho','people','Zoho People Professional — '+Math.max(5,s.employees)+' موظفين',['employees'],'scope-zoho-people','حد أدنى 5؛ ملفات الموظفين والحضور.',calcMul(rr.zohoPeopleMonthly,Math.max(5,s.employees)),calcMul(rr.zohoPeopleYearlyMonthly,12*Math.max(5,s.employees)));
  if(has('expenses'))add('zoho','expense','Zoho Expense Standard — '+Math.max(5,s.expenseUsers)+' مستخدمين',['expenses'],'scope-zoho-expense','مصروفات الموظفين والموافقات؛ حد أدنى 5.',calcMul(rr.zohoExpenseMonthly,Math.max(5,s.expenseUsers)),calcMul(rr.zohoExpenseYearlyMonthly,12*Math.max(5,s.expenseUsers)));
  if(has('dashboards'))add('zoho','analytics','Zoho Analytics Standard + مستخدمين إضافيين',['dashboards'],'scope-zoho-analytics','5 مستخدمين ضمن Standard؛ إجمالي '+s.reportUsers+' مستخدمًا للوحة.',rr.zohoAnalyticsMonthly+rr.zohoAnalyticsUserMonthly*Math.max(0,s.reportUsers-5),12*(rr.zohoAnalyticsYearlyMonthly+rr.zohoAnalyticsUserYearlyMonthly*Math.max(0,s.reportUsers-5)));
  if(has('documents'))add('zoho','workdrive','Zoho WorkDrive Team — '+Math.max(3,s.documentUsers)+' مستخدمين',['documents'],'scope-zoho-workdrive','حد أدنى 3؛ تخزين ومشاركة مستندات.',calcMul(rr.zohoWorkDriveMonthly,Math.max(3,s.documentUsers)),calcMul(rr.zohoWorkDriveYearlyMonthly,12*Math.max(3,s.documentUsers)));
  if(has('technology'))quote('zoho','creator','Zoho Creator / وظائف Zia المتقدمة',['technology'],'scope-zoho-one-details','Books لا يشمل Creator أو كامل Zia؛ السعر والنطاق يتحددان وفق التطبيقات المطلوبة.');
 }
 if(has('delivery')){
  add('zoho','routeiq','RouteIQ Professional — '+s.routeUsers+' مستخدمين',['delivery'],'scope-zoho-route','اشتراك مستقل عن One، لتوزيع المسارات والمتابعة؛ ربطه بأوامر Inventory يحتاج اختبارًا.',calcMul(rr.zohoRouteMonthly,s.routeUsers),calcMul(rr.zohoRouteYearlyMonthly,12*s.routeUsers));
  gap('zoho','ربط RouteIQ مع دورة التجهيز والتسليم',['delivery'],'scope-zoho-route','RouteIQ يعمل مع CRM؛ لا نفترض أن ربط الشحنات مع Inventory كامل تلقائيًا.');
 }
 if(has('manufacturing','quality','maintenance','fleet')){
  quote('zoho','mfg','حل تصنيع متقدم / Creator + تهيئة وتكامل',['manufacturing','quality','maintenance','fleet'],'scope-zoho-mfg','حل شريك Master Manufacturing Planner أو مشروع Creator؛ لا سعر منشور ولا دليل على تغطية جميع وحدات المصنع والجودة والصيانة والأسطول. يحدد الشريك النطاق؛ لا نكرر التكلفة لكل وظيفة.');
  gap('zoho','تصنيع MRP وجودة وصيانة وأسـطول بالمستوى المطلوب',['manufacturing','quality','maintenance','fleet'],'scope-zoho-mfg','Zoho Inventory يغطي التجميع فقط. الحل المقترح يحتاج إثبات تغطية الوظائف المختارة قبل اعتبار السعر مكافئًا.');
 }
 if(needsSalla)quote('zoho','salla','تكامل سلة — Books + مزامنة مخزون عند الحاجة',[],'zoho-salla','تثبيت تطبيق سلة مجاني؛ اكتمال مزامنة المخزون وتكلفة أي وسيط غير مثبتين.');
 // Qoyod: Advanced core + subscriptions that are independent; unknown alternatives must not be charged as zero.
 inc('qoyod','Advanced — Accounting · Purchase · Sales · Inventory · التقارير',['accounting','purchase','sales','inventory','dashboards','expenses','approvals','barcode'],'qoyod-pricing','الوظائف القياسية ضمن Advanced؛ ليست كل الخصائص الصناعية متوفرة.');
 if(needsPOS)inc('qoyod','QPOS — رسوم المستخدمين في الترخيص أعلاه',['pos'],'qoyod-pos-users');
 inc('qoyod','تصنيع المنتجات المجمعة',['manufacturing'],'q2-mfg','يغطي التجميع، لا نظام MRP كامل مثبت.');
 if(has('crm'))quote('qoyod','crm','QCRM — اشتراك مستقل',['crm'],'scope-qcrm','قيود يصرح بأنه اشتراك منفصل؛ السعر يحدد في العرض التجريبي.');
 if(has('employees')){
  const n=s.employees,annual=n>50?null:calcMul(s.qhrPromo?rr.qoyodHrOfferYearly:rr.qoyodHrYearly,n);
  add('qoyod','hr','QHR — '+n+' موظفين',['employees'],'scope-qhr','السنوي فقط منشور؛ '+(s.qhrPromo?'عرض محدود 120 ريالًا/موظف/سنة':'السعر المعتاد 180 ريالًا/موظف/سنة')+'. أكثر من 50 موظفًا يحتاج عرضًا.',null,annual);
 }
 if(has('delivery','presales','fleet')){
  quote('qoyod','distribution','QEnterprise / بديل للتوزيع والمندوبين',['delivery','presales','fleet'],'field-qoyod-delivery','QEnterprise منتج منفصل بعرض سعر ولا يشمل التصنيع حاليًا؛ السعر الإضافي أو البديل لا يمكن تأكيده حتى يُثبت التوافق مع Advanced.');
  gap('qoyod','دورة Pre-Sales / تجهيز الطلب / إدارة الأسطول',['delivery','presales','fleet'],'field-qoyod-delivery','عروض الأسعار وسند التسليم موجودان؛ دورة أمر بيع مستقل وإسناد الشحنة وتكامل الأسطول مع التصنيع ليست مثبتة.');
 }
 if(has('manufacturing','inventory','quality','maintenance')){
  quote('qoyod','industry','حل مخزون غذائي وتصنيع / جودة وصيانة متقدمة',['manufacturing','inventory','quality','maintenance'],'q2-mfg','يلزم حل خارجي أو بديل لتغطية الدفعات والصلاحية ومراكز العمل والجودة والصيانة بحسب النطاق المختار؛ لا سعر موثق ولا تغطية مثبتة.');
  gap('qoyod','مخزون الدفعات والصلاحية وMRP والجودة والصيانة',['inventory','manufacturing','quality','maintenance'],'q2-expiry','قيود المحاسبي لا يدعم تتبع الدفعات والصلاحية؛ لم تثبت بقية الوظائف الصناعية المتقدمة. لا يتحول الغياب إلى تكلفة صفر.');
 }
 if(has('sales'))gap('qoyod','قوائم أسعار خاصة لكل عميل',['sales'],'q2-prices','المورد يصرح بعدم دعمها أصليًا. البديل يدوي أو عمل خارجي يحتاج نطاقًا.');
 if(has('documents'))quote('qoyod','documents','نظام إدارة وثائق مستقل',['documents'],'q2-plans','مرفقات المعاملات ليست مكتبة مستندات كاملة؛ حل مستقل حسب الحاجة.');
 if(has('technology'))inc('qoyod','API وحقول مخصصة وQoyod AI',['technology'],'qoyod-ai','AI لإعداد الحساب، وليس مساويًا لوكلاء العمليات؛ أي مساعد خارجي مشروع مستقل.');
 if(needsSalla)quote('qoyod','salla','تكامل سلة ومزامنة المخزون',[],'q2-faq','التكامل معلن؛ السعر ونطاق المزامنة يحتاجان تأكيدًا.');
 // Daftra: Comprehensive includes MRP and core apps; distinct products/coverage gaps are explicit.
 inc('daftra','الشاملة — Accounting · POS · Inventory · Purchase · Sales · Manufacturing · Barcode',['accounting','pos','inventory','purchase','sales','manufacturing','barcode'],'daftra-pricing','المصنع والـBOM ومحطات العمل والتكاليف ضمن الشاملة.');
 inc('daftra','Sales Orders · المخزون · CRM · HR · المصروفات · التقارير · الموافقات · الوثائق',['presales','delivery','crm','employees','expenses','dashboards','approvals','documents'],'daftra-pricing');
 inc('daftra','API · حقول مخصصة · AI Coins',['integration','technology'],'daftra-pricing','الاستهلاك الإضافي للذكاء الاصطناعي غير محسوب.');
 if(has('employees')&&s.hrOnlyUsers>3)add('daftra','hr-only','حسابات HR فقط — '+(s.hrOnlyUsers-3)+' إضافية',['employees'],'daftra-pricing','3 حسابات موظفين HR فقط مشمولة؛ لا نكرر حساب المستخدمين الكاملين.',calcMul(rr.daftraHrMonthly,s.hrOnlyUsers-3),calcMul(rr.daftraHrYearlyMonthly,12*(s.hrOnlyUsers-3)));
 if(has('delivery')){
  quote('daftra','routes','Couriers on Routes — إدارة مسارات المندوبين',['delivery'],'field-daftra-routes','تطبيق موثق؛ لم أجد سعرًا منفصلًا أو إثبات شموله في الشاملة؛ أدخل عرضًا مؤكدًا حتى لو كان 0.');
  gap('daftra','تجميع حمولة المركبة وتتبع التسليم المتقدم',['delivery'],'field-daftra-routes','التجهيز وسند التسليم مدعومان؛ تخطيط حمولة ومسار المركبة كاملًا غير مثبت.');
 }
 if(has('quality','fleet','maintenance')){
  quote('daftra','operations','استكمال الجودة / الأسطول / الصيانة الوقائية',['quality','fleet','maintenance'],'d2-quality-form','نماذج الجودة وصيانة الأصل متاحة بحدود؛ يلزم حل أو تهيئة إضافية حسب الوحدات المختارة، دون سعر أو تغطية كاملة مثبتة.');
  gap('daftra','الجودة الصناعية وإدارة الأسطول والصيانة الوقائية',['quality','fleet','maintenance'],'d2-operations','الوظائف المساندة ليست مكافئة لوحدات Odoo الكاملة من حيث العمق الموثق.');
 }
 if(needsSalla){add('daftra','salla','تطبيق سلة المدفوع',[],'daftra-salla-price-2026','الموصل يعلن المزامنة؛ وثائق أقدم تختلف في نطاق مزامنة المخزون، يلزم اختبارها.',r.daftraSallaMonthly,r.daftraSallaAnnual);gap('daftra','مزامنة مخزون سلة في الاتجاه المطلوب',[],'daftra-salla-price-2026','النطاق يحتاج اختبارًا بسبب اختلاف وثائق المورد؛ رسوم إضافية محتملة.');}
 // Optional advanced capabilities are not forced into the ordinary retail + delivery scenario.
 if(s.integratedMada&&needsPOS)for(const v of Object.values(by)){
  const ids={odoo:'o2-mada',zoho:'z2-paytabs',qoyod:'q2-hala',daftra:'d2-mada'};
  quote(v.id,'mada','ربط مباشر بجهاز مدى',[],ids[v.id],'يحتاج عرضًا للجهاز والبنك المتوافق؛ لا نعتبر الدفع اليدوي ربطًا مباشرًا.');
  if(v.id==='daftra'||v.id==='zoho')gap(v.id,'الربط المباشر بجهاز مدى غير مثبت أو غير مدعوم',[],ids[v.id],'لا يثبت الربط بمجرد توفر بوابة دفع أو طريقة بطاقة.');
 }
 if(s.driverStandalone&&has('delivery')){
  quote('odoo','driver-app','تطبيق سائق مستقل وإثبات التسليم',[],'field-odoo-driver','يحتاج موديول طرف ثالث واستضافة Odoo.sh أو خاصة؛ عرض سعر.');
  quote('qoyod','driver-app','تطبيق سائق مستقل',[],'field-qoyod-delivery','توافره وسعره يحتاجان تأكيدًا.');
  quote('daftra','driver-app','تطبيق سائق مستقل',[],'field-daftra-routes','لا دليل على تطبيق سائق مستقل لإثبات تسليم الطلب؛ يحتاج عرضًا.');
 }
 const factor=s.vat?1.15:1,withVat=v=>round(v*factor);
 const vendors=Object.values(by).map(v=>{
  const lm=v.lines,knownMonthly=withVat(nsum(lm,'monthly')),knownAnnual=withVat(nsum(lm,'annual'));
  const missingMonthly=lm.filter(l=>l.monthly===null),missingAnnual=lm.filter(l=>l.annual===null);
  const setupValue=quoteInputs[v.id+':implementation']?.once;
  const setup=setupValue===undefined||setupValue===''?null:Math.max(0,Number(setupValue));
  const functionalComplete=v.gaps.length===0;
  return {...v,knownMonthly,knownAnnual,monthly:!missingMonthly.length&&functionalComplete?knownMonthly:null,annual:!missingAnnual.length&&functionalComplete?knownAnnual:null,missingMonthly,missingAnnual,setup:setup===null||!Number.isFinite(setup)?null:withVat(setup),functionalComplete,recurringComplete:functionalComplete&&!missingMonthly.length&&!missingAnnual.length};
 });
 return {errors:[],vendors,scenario:s,needsSalla,needsPOS,selected:[...selected],odooStandardReference:{monthly:withVat((s.renewal?r.odooStandardRenewMonthly:r.odooStandardMonthly)*s.users*s.fx),annual:withVat((s.renewal?r.odooStandardRenewAnnual:r.odooStandardAnnual)*s.users*s.fx*12)}};
}
