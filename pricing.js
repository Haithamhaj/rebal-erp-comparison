// Pricing audited 2026-12-01; published rates are not binding quotations.
export const defaults=Object.freeze({users:10,posUsers:4,employees:10,branches:2,registers:2,warehouses:3,fx:3.75,vat:false,renewal:false,odooPlan:'custom',odooLightUsers:0,zohoPlan:'flexible',zohoPosPlan:'professional',zohoPosCurrency:'usd',qoyodPromo:false,daftraOwnerIncluded:true,offlineDevices:0,salla:false,implementation:'',extraMonthly:'',extraAnnual:''});
export const rates=Object.freeze({
 odooCustomMonthly:32,odooCustomAnnual:25.5,odooCustomRenewMonthly:40,odooCustomRenewAnnual:32,odooStandardMonthly:16.9,odooStandardAnnual:13.5,odooStandardRenewMonthly:21.1,odooStandardRenewAnnual:16.9,odooLightMonthly:5.9,
 zohoBooksMonthly:349,zohoBooksAnnual:280,zohoBooksUserMonthly:10,zohoBooksUserAnnual:8,zohoBooksLocationMonthly:44,zohoBooksLocationAnnual:36,
 zohoFlexibleMonthly:383,zohoFlexibleAnnual:329,zohoEmployeeMonthly:164,zohoEmployeeAnnual:135,
 zohoPosStdMonthly:20,zohoPosStdAnnual:15,zohoPosMonthly:40,zohoPosAnnual:30,zohoPosPremiumMonthly:75,zohoPosPremiumAnnual:60,
 zohoPosAedStdMonthly:49,zohoPosAedStdAnnual:39,zohoPosAedProMonthly:99,zohoPosAedProAnnual:79,zohoPosAedPremiumMonthly:159,zohoPosAedPremiumAnnual:129,zohoPosUserMonthly:5,zohoPosUserAnnual:50,zohoPosRegisterMonthly:null,zohoPosRegisterAnnual:null,
 qoyodMonthly:330,qoyodAnnual:3300,qoyodOfferAnnual:2211,qoyodPosMonthly:50,qoyodPosAnnual:600,qoyodUserMonthly:20,qoyodUserAnnual:240,qoyodLocationMonthly:40,qoyodLocationAnnual:480,
 daftraMonthly:320,daftraAnnual:2700,daftraUserMonthly:35,daftraUserAnnual:315,daftraBranchMonthly:195,daftraBranchAnnual:1860,daftraWarehouseMonthly:58.5,daftraWarehouseAnnual:540,daftraOfflineMonthly:48.75,daftraOfflineAnnual:450,
 odooSallaMonthly:60,odooSallaAnnual:700,zohoSallaMonthly:null,zohoSallaAnnual:null,qoyodSallaMonthly:null,qoyodSallaAnnual:null,daftraSallaMonthly:50,daftraSallaAnnual:500
});
const g=(label,key,unit)=>[label,key,unit], m='ر.س/شهر', y='ر.س/سنة', usd='USD/مستخدم/شهر';
const pair=(prefix,label,monthUnit=m,yearUnit=y)=>[g(label+' — شهري',prefix+'Monthly',monthUnit),g(label+' — سنوي',prefix+'Annual',yearUnit)];
export const rateGroups={
 odoo:[...['Custom','Standard'].flatMap(p=>[...pair('odoo'+p,p+' أول سنة',usd,usd+' (مكافئ)'),...pair('odoo'+p+'Renew',p+' تجديد',usd,usd+' (مكافئ)')]),g('Light User — سعر معروض، يحتاج عرضًا','odooLightMonthly',usd)],
 zoho:[...pair('zohoBooks','Books Elite',m,m+' (مكافئ)'),...pair('zohoBooksUser','مستخدم Books إضافي',m,m+' (مكافئ)'),...pair('zohoBooksLocation','موقع Books إضافي',m,m+' (مكافئ)'),...['Flexible','Employee'].flatMap(p=>pair('zoho'+p,'Zoho One '+p,'ر.س/مستخدم/شهر','ر.س/مستخدم/شهر (مكافئ)')),...['Std','','Premium'].flatMap(p=>pair('zohoPos'+p,'POS '+(p||'Professional')+' — USD','USD/موقع/شهر','USD/موقع/شهر (مكافئ)')),...['Std','Pro','Premium'].flatMap(p=>pair('zohoPosAed'+p,'POS '+p+' — AED','AED/موقع/شهر','AED/موقع/شهر (مكافئ)')),...pair('zohoPosUser','مستخدم POS إضافي','USD/شهر','USD/سنة'),...pair('zohoPosRegister','جهاز POS إضافي — يحتاج تأكيدًا','USD/شهر','USD/سنة')],
 qoyod:[...pair('qoyod','Advanced'),g('عرض Advanced لمدة 3 سنوات — السعر السنوي','qoyodOfferAnnual',y),...pair('qoyodPos','مستخدم POS'),...pair('qoyodUser','مستخدم عادي إضافي'),...pair('qoyodLocation','موقع إضافي')],
 daftra:[...pair('daftra','الشاملة'),...pair('daftraUser','مستخدم إضافي'),...pair('daftraBranch','فرع إضافي'),...pair('daftraWarehouse','مستودع إضافي'),...pair('daftraOffline','جهاز أوفلاين إضافي')]
};
for(const id of Object.keys(rateGroups))rateGroups[id].push(...pair(id+'Salla','موصل سلة'));
const sum=values=>values.some(v=>v===null)?null:values.reduce((a,b)=>a+b,0);
const mul=(v,n)=>n===0?0:v===null?null:v*n;
const opt=v=>v===''||v===null||v===undefined?0:Number(v);
const line=(label,monthly,annual)=>({label,monthly,annual});
export function calculate(input={},overrides={}){
 const s={...defaults,...input},r={...rates,...overrides},errors=[];
 for(const k of ['users','posUsers','employees','branches','registers','warehouses','offlineDevices','odooLightUsers'])if(!Number.isInteger(s[k])||s[k]<(['posUsers','offlineDevices','odooLightUsers'].includes(k)?0:1))errors.push('أدخل أعدادًا صحيحة صالحة للمستخدمين والمواقع والأجهزة.');
 if(s.posUsers>s.users||s.odooLightUsers>=s.users)errors.push('مستخدمو POS وLight ضمن الإجمالي، ويلزم مستخدم Odoo كامل واحد على الأقل.');
 if(s.zohoPlan==='employee'&&s.employees<s.users)errors.push('في خطة جميع الموظفين، عدد الموظفين لا يقل عن عدد المستخدمين.');
 if(s.registers<s.branches)errors.push('عدد أجهزة الكاشير لا يقل عن عدد فروع البيع.');
 if(s.offlineDevices>s.registers)errors.push('أجهزة أوفلاين دفترة لا تتجاوز إجمالي أجهزة الكاشير.');
 if(!Number.isFinite(s.fx)||s.fx<=0)errors.push('سعر الصرف يجب أن يكون أكبر من صفر.');
 if(!['standard','custom'].includes(s.odooPlan)||!['books','flexible','employee'].includes(s.zohoPlan)||!['standard','professional','premium'].includes(s.zohoPosPlan)||!['usd','aed'].includes(s.zohoPosCurrency))errors.push('خطة غير صالحة.');
 for(const [k,v] of Object.entries(r))if(v!==null&&(!Number.isFinite(v)||v<0))errors.push('سعر غير صالح: '+k);
 for(const k of ['implementation','extraMonthly','extraAnnual'])if(s[k]!==''&&s[k]!==null&&(!Number.isFinite(Number(s[k]))||Number(s[k])<0))errors.push('الرسوم الاختيارية يجب أن تكون غير سالبة.');
 if(errors.length)return {errors:[...new Set(errors)],vendors:[]};
 const prefix='odoo'+(s.odooPlan==='custom'?'Custom':'Standard')+(s.renewal?'Renew':''),full=s.users-s.odooLightUsers;
 const zOnePrefix='zoho'+(s.zohoPlan==='employee'?'Employee':'Flexible'),licensed=s.zohoPlan==='employee'?s.employees:s.users;
 const limits={standard:{users:3,registers:1,usd:'Std',aed:'Std',name:'Standard'},professional:{users:10,registers:3,usd:'',aed:'Pro',name:'Professional'},premium:{users:15,registers:5,usd:'Premium',aed:'Premium',name:'Premium'}}[s.zohoPosPlan];
 const zPosPrefix='zohoPos'+(s.zohoPosCurrency==='aed'?'Aed'+limits.aed:limits.usd),posFx=s.zohoPosCurrency==='aed'?s.fx/3.6725:s.fx;
 const zExtraUsers=Math.max(0,s.posUsers-s.branches*limits.users),zExtraRegisters=Math.max(0,s.registers-s.branches*limits.registers);
 const zBookUsers=Math.max(0,s.users-10),zBookLocations=Math.max(0,s.branches-8);
 const qUsers=Math.max(0,s.users-5-s.posUsers),qLocations=Math.max(0,Math.max(s.branches,s.warehouses)-5);
 const dUsers=Math.max(0,s.users-(s.daftraOwnerIncluded?2:1)),dBranches=Math.max(0,s.branches-1),dWarehouses=Math.max(0,s.warehouses-5),dOffline=Math.max(0,s.offlineDevices-1);
 const items={
  odoo:[line(full+' مستخدم كامل — '+s.odooPlan,mul(r[prefix+'Monthly'],full*s.fx),mul(r[prefix+'Annual'],full*s.fx*12)),...(s.odooLightUsers?[line(s.odooLightUsers+' Light User — تقدير مشروط بعرض أودو',mul(r.odooLightMonthly,s.odooLightUsers*s.fx),mul(r.odooLightMonthly,s.odooLightUsers*s.fx*12))]:[])],
  zoho:[...(s.zohoPlan==='books'?[line('Zoho Books Elite — 10 مستخدمين و5 مستودعات',r.zohoBooksMonthly,mul(r.zohoBooksAnnual,12)),...(zBookUsers?[line(zBookUsers+' مستخدم Books إضافي',mul(r.zohoBooksUserMonthly,zBookUsers),mul(r.zohoBooksUserAnnual,zBookUsers*12))]:[]),...(zBookLocations?[line(zBookLocations+' موقع Books إضافي',mul(r.zohoBooksLocationMonthly,zBookLocations),mul(r.zohoBooksLocationAnnual,zBookLocations*12))]:[]),...(s.warehouses>5?[line('توسعة المستودعات فوق 5 — عرض سعر',null,null)]:[])]:[line('Zoho One — '+licensed+' '+(s.zohoPlan==='employee'?'موظفًا':'مستخدمًا')+' (تسعير سعودي)',mul(r[zOnePrefix+'Monthly'],licensed),mul(r[zOnePrefix+'Annual'],licensed*12))]),line('Zoho POS '+limits.name+' — '+s.branches+' مواقع ('+s.zohoPosCurrency.toUpperCase()+')',mul(r[zPosPrefix+'Monthly'],s.branches*posFx),mul(r[zPosPrefix+'Annual'],s.branches*posFx*12)),...(zExtraUsers?[line(zExtraUsers+' مستخدم POS إضافي',s.zohoPosCurrency==='usd'?mul(r.zohoPosUserMonthly,zExtraUsers*s.fx):null,s.zohoPosCurrency==='usd'?mul(r.zohoPosUserAnnual,zExtraUsers*s.fx):null)]:[]),...(zExtraRegisters?[line(zExtraRegisters+' جهاز POS إضافي',s.zohoPosCurrency==='usd'?mul(r.zohoPosRegisterMonthly,zExtraRegisters*s.fx):null,s.zohoPosCurrency==='usd'?mul(r.zohoPosRegisterAnnual,zExtraRegisters*s.fx):null)]:[])],
  qoyod:[line('Advanced — 5 مستخدمين و5 مواقع'+(s.qoyodPromo&&!s.renewal?'؛ عرض 3 سنوات للسنوي':''),r.qoyodMonthly,s.qoyodPromo&&!s.renewal?r.qoyodOfferAnnual:r.qoyodAnnual),line(s.posUsers+' مستخدمي POS (يشمل دخول قيود)',mul(r.qoyodPosMonthly,s.posUsers),mul(r.qoyodPosAnnual,s.posUsers)),line(qUsers+' مستخدمين عاديين إضافيين',mul(r.qoyodUserMonthly,qUsers),mul(r.qoyodUserAnnual,qUsers)),...(qLocations?[line(qLocations+' مواقع إضافية',mul(r.qoyodLocationMonthly,qLocations),mul(r.qoyodLocationAnnual,qLocations))]:[])],
  daftra:[line('الشاملة — مالك الحساب لا يُحسب + مستخدم إضافي مشمول',r.daftraMonthly,r.daftraAnnual),line(dUsers+' مستخدمين إضافيين',mul(r.daftraUserMonthly,dUsers),mul(r.daftraUserAnnual,dUsers)),line(dBranches+' فروع إضافية',mul(r.daftraBranchMonthly,dBranches),mul(r.daftraBranchAnnual,dBranches)),...(dWarehouses?[line(dWarehouses+' مستودعات إضافية',mul(r.daftraWarehouseMonthly,dWarehouses),mul(r.daftraWarehouseAnnual,dWarehouses))]:[]),...(s.offlineDevices?[line(s.offlineDevices+' أجهزة أوفلاين؛ جهاز واحد مشمول',mul(r.daftraOfflineMonthly,dOffline),mul(r.daftraOfflineAnnual,dOffline))]:[])]
 };
 const warnings={
  odoo:['السعر الإقليمي شوهد مباشرة من صفحة أودو في السعودية في 1 ديسمبر 2026؛ السعر النهائي عند الشراء. خصم السنة الأولى للمستخدمين المبدئيين.','استضافة Odoo Online مشمولة؛ Odoo.sh والتنفيذ والأجهزة والتكاملات الخارجية غير مشمولة.',...(s.odooPlan==='standard'&&s.salla?['تنبيه: ربط سلة عبر External API يتطلب Custom.']:[]),...(s.odooLightUsers?['Light User معروض بـ5.90 USD شهريًا؛ شروط الجمع والتجديد وفترة الفوترة تحتاج عرضًا رسميًا. لا يصلح لمحاسب أو مندوب يحتاج Sales.']:[])],
  zoho:[s.zohoPlan==='books'?'Books Elite اشتراك سعودي مستقل يتضمن المخزون المتقدم؛ لا تضف اشتراك Inventory تلقائيًا. لا يشمل One/CRM/HR/RouteIQ.':'Zoho One Standard: قيم SAR من بيانات الأسعار الرسمية، دون خصومات مؤقتة. POS محسوب منفصلًا حتى يؤكد المزود شموله.','صفحة POS السعودية الإنجليزية تعرض USD والعربية AED بأسعار مختلفة؛ اختر المرجع وتأكد من فاتورة السعودية. نفترض توزيع المستخدمين والأجهزة بالتساوي بين المواقع.','التصنيع الكامل MRP غير مشمول؛ مزامنة POS وBooks Elite ودورة المستودع تحتاج اختبارًا في السعودية.',...(s.zohoPlan==='employee'?['يلزم ترخيص جميع الموظفين.']:[]),...(s.zohoPosPlan==='standard'?['Standard لا يشمل Session & Cash Tracking مثل Professional.']:[])],
  qoyod:['المتقدمة: 330 شهريًا و3,300 سنويًا قبل الضريبة حسب مركز المساعدة وصفحة الاشتراك. مستخدم POS يُضاف كمستخدم في قيود؛ لا يُحسب مرتين.','5 مواقع مشمولة؛ التقدير يفترض تداخل مواقع الفروع والمستودعات ويحسب الأكبر منهما؛ إن كانت مستقلة، يلزم تسعير العدد الفعلي. QHR وQCRM وQEnterprise غير مشمولة.',...(s.qoyodPromo&&!s.renewal?['العرض المعلن 2,211 سنويًا لمدة 3 سنوات؛ أهلية العميل وشروط السداد والإضافات المجانية تحتاج تأكيدًا. لم نحتسب خصمًا على الإضافات.']:[])],
  daftra:['مالك الحساب لا يُحسب في حد المستخدمين حسب دليل دفترة؛ الشاملة تشمل مستخدمًا إضافيًا واحدًا و5 مستودعات وجهاز أوفلاين واحدًا.','الفرع يختلف عن المستودع: إذا أردت المصنع كفرع مستقل فزِد الفروع. بعض العقود لها حد مشترك للفروع والمستخدمين؛ تحقق من عقدك.','ضريبة 15% تُعرض كتقدير عند تفعيل الخيار؛ السعر النهائي شامل الضريبة يحتاج تأكيد دفترة.']
 };
 const factor=s.vat?1.15:1;
 const vendors=Object.entries(items).map(([id,lines])=>{
  if(s.salla){lines.push(line('ربط سلة — رسوم الموصل',r[id+'SallaMonthly'],r[id+'SallaAnnual']));warnings[id].push('لا يشمل اشتراك متجر سلة؛ نطاق المزامنة يحتاج اختبارًا.');}
  if(opt(s.extraMonthly)||opt(s.extraAnnual))lines.push(line('رسوم دورية أدخلها المستخدم',opt(s.extraMonthly),opt(s.extraAnnual)));
  const mb=sum(lines.map(x=>x.monthly)),ab=sum(lines.map(x=>x.annual)),setup=s.renewal?0:opt(s.implementation),apply=v=>v===null?null:Math.round((v*factor+Number.EPSILON)*100)/100;
  return {id,lines,monthly:apply(mb),annual:apply(ab),equivalent:apply(ab===null?null:ab/12),monthlyYear:apply(mb===null?null:mb*12+setup),annualYear:apply(ab===null?null:ab+setup),firstInvoice:apply(mb===null?null:mb+setup),subtotalMonthly:apply(lines.reduce((a,x)=>a+(x.monthly??0),0)),subtotalAnnual:apply(lines.reduce((a,x)=>a+(x.annual??0),0)),setup:apply(setup),warnings:warnings[id],complete:false,normalExtra:id==='qoyod'?qUsers:undefined};
 });
 return {errors,vendors,scenario:s};
}
