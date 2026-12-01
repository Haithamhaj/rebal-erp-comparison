export const defaults = Object.freeze({ users:10, posUsers:4, employees:10, branches:2, registers:2, warehouses:3, fx:3.75, vat:false, renewal:false, odooPlan:'custom', zohoPlan:'flexible', offlineDevices:0, salla:false, implementation:'', extraMonthly:'', extraAnnual:'' });

// These are editable reference scenarios, not a Saudi quotation.
export const rates = Object.freeze({
  odooCustomMonthly:32, odooCustomAnnual:25.5, odooCustomRenewMonthly:40, odooCustomRenewAnnual:32,
  odooStandardMonthly:16.9, odooStandardAnnual:13.5, odooStandardRenewMonthly:null, odooStandardRenewAnnual:null,
  zohoFlexibleMonthly:383, zohoFlexibleAnnual:329, zohoEmployeeMonthly:164, zohoEmployeeAnnual:135,
  zohoPosMonthly:40, zohoPosAnnual:30,
  qoyodMonthly:330, qoyodAnnual:3300, qoyodPosMonthly:50, qoyodPosAnnual:600, qoyodUserMonthly:20, qoyodUserAnnual:240,
  daftraMonthly:320, daftraAnnual:2700, daftraUserMonthly:35, daftraUserAnnual:315, daftraBranchMonthly:195, daftraBranchAnnual:1860, daftraOfflineMonthly:48.75, daftraOfflineAnnual:450,
  odooSallaMonthly:60, odooSallaAnnual:700, zohoSallaMonthly:null, zohoSallaAnnual:null, qoyodSallaMonthly:null, qoyodSallaAnnual:null, daftraSallaMonthly:null, daftraSallaAnnual:500
});

export const rateGroups = {
  odoo:[['Custom — أول سنة / شهري','odooCustomMonthly','USD/مستخدم/شهر'],['Custom — سنوي: مكافئ شهري','odooCustomAnnual','USD/مستخدم/شهر'],['Custom — تجديد / شهري','odooCustomRenewMonthly','USD/مستخدم/شهر'],['Custom — تجديد / سنوي','odooCustomRenewAnnual','USD/مستخدم/شهر'],['Standard — أول سنة / شهري','odooStandardMonthly','USD/مستخدم/شهر'],['Standard — أول سنة / سنوي','odooStandardAnnual','USD/مستخدم/شهر'],['Standard — تجديد / شهري','odooStandardRenewMonthly','USD/مستخدم/شهر'],['Standard — تجديد / سنوي','odooStandardRenewAnnual','USD/مستخدم/شهر'],['سلة / شهري','odooSallaMonthly','ر.س/شهر'],['سلة / سنوي','odooSallaAnnual','ر.س/سنة']],
  zoho:[['Flexible / شهري','zohoFlexibleMonthly','ر.س/مستخدم/شهر'],['Flexible / سنوي: مكافئ شهري','zohoFlexibleAnnual','ر.س/مستخدم/شهر'],['All employee / شهري','zohoEmployeeMonthly','ر.س/موظف/شهر'],['All employee / سنوي: مكافئ شهري','zohoEmployeeAnnual','ر.س/موظف/شهر'],['POS Professional / شهري','zohoPosMonthly','USD/موقع/شهر'],['POS Professional / سنوي','zohoPosAnnual','USD/موقع/شهر'],['سلة / شهري','zohoSallaMonthly','ر.س/شهر'],['سلة / سنوي','zohoSallaAnnual','ر.س/سنة']],
  qoyod:[['المتقدمة / شهري','qoyodMonthly','ر.س/شهر'],['المتقدمة / سنوي','qoyodAnnual','ر.س/سنة'],['مستخدم POS / شهري','qoyodPosMonthly','ر.س/مستخدم/شهر'],['مستخدم POS / سنوي','qoyodPosAnnual','ر.س/مستخدم/سنة'],['مستخدم عادي إضافي / شهري','qoyodUserMonthly','ر.س/مستخدم/شهر'],['مستخدم عادي إضافي / سنوي','qoyodUserAnnual','ر.س/مستخدم/سنة'],['سلة / شهري','qoyodSallaMonthly','ر.س/شهر'],['سلة / سنوي','qoyodSallaAnnual','ر.س/سنة']],
  daftra:[['الشاملة / شهري','daftraMonthly','ر.س/شهر'],['الشاملة / سنوي','daftraAnnual','ر.س/سنة'],['مستخدم إضافي / شهري','daftraUserMonthly','ر.س/مستخدم/شهر'],['مستخدم إضافي / سنوي','daftraUserAnnual','ر.س/مستخدم/سنة'],['فرع إضافي / شهري','daftraBranchMonthly','ر.س/فرع/شهر'],['فرع إضافي / سنوي','daftraBranchAnnual','ر.س/فرع/سنة'],['جهاز POS دون اتصال / شهري','daftraOfflineMonthly','ر.س/جهاز/شهر'],['جهاز POS دون اتصال / سنوي','daftraOfflineAnnual','ر.س/جهاز/سنة'],['سلة / شهري','daftraSallaMonthly','ر.س/شهر'],['سلة / سنوي','daftraSallaAnnual','ر.س/سنة']]
};
const sum = values => values.some(v=>v===null) ? null : values.reduce((a,b)=>a+b,0);
const multiply = (v,n) => n===0 ? 0 : v===null ? null : v*n;
const optional = value => value === '' || value === null || value === undefined ? 0 : Number(value);
export function calculate(input={}, overrides={}) {
  const s={...defaults,...input}; const r={...rates,...overrides};
  const errors=[];
  for(const key of ['users','posUsers','employees','branches','registers','warehouses','offlineDevices']) if(!Number.isInteger(s[key]) || s[key]<(key==='posUsers'||key==='offlineDevices'?0:1)) errors.push('أدخل أعدادًا صحيحة صالحة للمستخدمين والمواقع والأجهزة.');
  if(s.posUsers>s.users) errors.push('مستخدمو POS جزء من إجمالي المستخدمين، ولا يمكن أن يتجاوزوه.');
  if(s.zohoPlan==='employee' && s.employees<s.users) errors.push('خطة جميع الموظفين: عدد الموظفين لا يقل عن المستخدمين المرخّصين.');
  if(!Number.isFinite(s.fx)||s.fx<=0) errors.push('سعر الصرف يجب أن يكون أكبر من صفر.');
  if(!['custom','standard'].includes(s.odooPlan)||!['flexible','employee'].includes(s.zohoPlan)) errors.push('خطة غير صالحة.');
  for(const [k,v] of Object.entries(r)) if(v!==null&&(!Number.isFinite(v)||v<0)) errors.push(`سعر غير صالح: ${k}`);
  for(const key of ['implementation','extraMonthly','extraAnnual']) if(s[key]!==''&&s[key]!==null&&(!Number.isFinite(Number(s[key]))||Number(s[key])<0)) errors.push('الرسوم الاختيارية يجب أن تكون أرقامًا غير سالبة.');
  if(errors.length) return {errors:[...new Set(errors)],vendors:[]};
  const prefix=s.odooPlan==='custom'?'odooCustom':'odooStandard';
  const term=s.renewal?'Renew':''; const zoho=s.zohoPlan==='flexible'?'zohoFlexible':'zohoEmployee';
  const licensed=s.zohoPlan==='employee'?s.employees:s.users;
  const normalExtra=Math.max(0,s.users-5-s.posUsers);
  const line=(label,monthly,annual)=>({label,monthly,annual});
  const items={
    odoo:[line(`${s.users} مستخدمين · ${s.odooPlan==='custom'?'Custom':'Standard'}`,multiply(r[`${prefix}${term}Monthly`],s.users*s.fx),multiply(r[`${prefix}${term}Annual`],s.users*s.fx*12))],
    zoho:[line(`Zoho One · ${licensed} ${s.zohoPlan==='employee'?'موظفًا':'مستخدمًا'}`,r[`${zoho}Monthly`]*licensed,r[`${zoho}Annual`]*licensed*12),line(`POS Professional · ${s.branches} مواقع — مرجع دولي`,r.zohoPosMonthly*s.branches*s.fx,r.zohoPosAnnual*s.branches*s.fx*12)],
    qoyod:[line('قيود المتقدمة · ٥ مستخدمين أساسيين',r.qoyodMonthly,r.qoyodAnnual),line(`${s.posUsers} مستخدمي POS (يشمل صلاحية المحاسبة)`,r.qoyodPosMonthly*s.posUsers,r.qoyodPosAnnual*s.posUsers),line(`${normalExtra} مستخدمين عاديين إضافيين`,r.qoyodUserMonthly*normalExtra,r.qoyodUserAnnual*normalExtra)],
    daftra:[line('دفترة الشاملة · افتراض مستخدمين وفرع',r.daftraMonthly,r.daftraAnnual),line(`${Math.max(0,s.users-2)} مستخدمين إضافيين`,r.daftraUserMonthly*Math.max(0,s.users-2),r.daftraUserAnnual*Math.max(0,s.users-2)),line(`${Math.max(0,s.branches-1)} فروع إضافية`,r.daftraBranchMonthly*Math.max(0,s.branches-1),r.daftraBranchAnnual*Math.max(0,s.branches-1)),line(`${s.offlineDevices} أجهزة POS دون اتصال`,r.daftraOfflineMonthly*s.offlineDevices,r.daftraOfflineAnnual*s.offlineDevices)]
  };
  const warnings={
    odoo:['السعر الإقليمي والخصم وصلاحية عرض السنة الأولى تحتاج تأكيدًا.','التنفيذ والترحيل والتخصيص وOdoo.sh والأجهزة وخدمات AI ليست في المجموع المرجعي.',...(s.odooPlan==='standard'?['Standard لا يتيح API الخارجي؛ أي ربط يتطلبه يحتاج Custom.']:[])],
    zoho:['إجمالي سعودي غير مؤكد: POS محسوب بمرجع دولي، والتضمين في One واحتمال ازدواج الترخيص يحتاجان تأكيدًا.','لا يتضمن السيناريو حل تصنيع متكاملًا. رسوم Zia والخدمات الخارجية وحدود التطبيقات تحتاج مراجعة.',...(s.zohoPlan==='employee'?['يجب ترخيص جميع موظفي الشركة؛ العدد مستقل عن مستخدمي النظام.']:[])],
    qoyod:['حدود المستودعات مستقلة عن المواقع وتحتاج تأكيدًا.','الأجهزة والربط والتنفيذ وأي توسعة تصنيع غير مسعّرة.',...(s.branches>5||s.warehouses>5?['تجاوز ٥ مواقع أو مستودعات: عرض سعر مطلوب، الزيادة غير محسوبة.']:[])],
    daftra:['افتراض مستخدمين وفرع مشمولين يحتاج تثبيتًا من عرض سعودي.','حد المستودعات والأجهزة الإضافية غير مؤكد؛ المستودع ليس فرعًا.']
  };
  const factor=s.vat?1.15:1;
  const vendors=Object.entries(items).map(([id,lines])=>{
    if(s.salla){lines.push(line('ربط سلة — مرجع يحتاج تأكيدًا',r[`${id}SallaMonthly`],r[`${id}SallaAnnual`]));warnings[id].push('تثبيت تطبيق سلة مجانًا لا يثبت مجانية الخدمة المستمرة.');}
    if(optional(s.extraMonthly)||optional(s.extraAnnual))lines.push(line('رسوم دورية أدخلها المستخدم',optional(s.extraMonthly),optional(s.extraAnnual)));
    const monthlyBase=sum(lines.map(x=>x.monthly)), annualBase=sum(lines.map(x=>x.annual));
    const setup=s.renewal?0:optional(s.implementation);
    const apply=v=>v===null?null:v*factor;
    const subtotalMonthly=apply(lines.reduce((a,x)=>a+(x.monthly??0),0));
    const subtotalAnnual=apply(lines.reduce((a,x)=>a+(x.annual??0),0));
    return {id,lines,monthly:apply(monthlyBase),annual:apply(annualBase),equivalent:apply(annualBase===null?null:annualBase/12),monthlyYear:apply(monthlyBase===null?null:monthlyBase*12+setup),annualYear:apply(annualBase===null?null:annualBase+setup),firstInvoice:apply(monthlyBase===null?null:monthlyBase+setup),subtotalMonthly,subtotalAnnual,setup:apply(setup),warnings:warnings[id],complete:false,normalExtra:id==='qoyod'?normalExtra:undefined};
  });
  return {errors, vendors, scenario:s};
}
