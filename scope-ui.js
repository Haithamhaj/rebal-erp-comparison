import {compareScope,scopeDefaults} from './scope-pricing.js';
import {vendors,modules,sources} from './data.js';
import {sourceLink} from './source-links.js';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>n===null||n===undefined?'غير مسعّر':new Intl.NumberFormat('ar-SA',{maximumFractionDigits:2}).format(n)+' ر.س';
const source=id=>sources[id]?sourceLink(sources[id],'المصدر ↗'):'';
const sourceFor=id=>{
 const data={'scope-zoho-route':'scope-zoho-route-sar','scope-zoho-crm':'scope-zoho-crm-sar','scope-zoho-people':'scope-zoho-people-sar','scope-zoho-analytics':'scope-zoho-analytics-sar','scope-zoho-workdrive':'scope-zoho-workdrive-sar','zoho-one-pricing':'scope-zoho-one-sar'}[id];
 return source(id)+(data?' '+sourceLink(sources[data],'بيانات السعر ↗'):'');
};
const statusText=v=>v.functionalComplete?(v.missingAnnual.length||v.missingMonthly.length?'التراخيص تحتاج استكمال تسعير':'التسعير الأساسي محسوب؛ يلزم اختبار القبول'):'نطاق غير مكافئ بعد';
const typeText={base:'اشتراك / تراخيص',addon:'إضافة مسعّرة',quote:'عرض سعر مطلوب'};
function field(v,l,cycle,state){
 const val=state.scopeQuotes[v.id+':'+l.key]?.[cycle], amount=l[cycle];
 if(!l.editable)return '<span>'+money(amount)+'</span>';
 // Quote inputs are BEFORE VAT, even when displayed totals include VAT.
 return '<input class="scope-amount-input" type="number" min="0" step="0.01" inputmode="decimal" data-scope-key="'+esc(v.id+':'+l.key)+'" data-scope-cycle="'+cycle+'" aria-label="'+esc(l.label+' - '+(cycle==='monthly'?'السعر الشهري':'السعر السنوي'))+'" placeholder="'+(amount===null?'عرض سعر':'')+'" value="'+esc(val!==undefined&&val!==''?val:amount??'')+'"><small class="scope-amount-caption">'+(l.overridden?'إدخال المستخدم':amount===null?'لم يُنشر السعر':'قبل الضريبة')+'</small>';
}
function details(v,state){
 const meta=vendors.find(x=>x.id===v.id), factor=state.scenario.vat?1.15:1;
 const rows=v.lines.map(l=>'<tr><th scope="row"><b>'+esc(l.label)+'</b><small class="scope-kind">'+esc(l.overridden?'سعر مدخل يدويًا':typeText[l.kind])+'</small><small>'+esc(l.comment)+'</small><div class="scope-sources">'+sourceFor(l.source)+'</div></th><td>'+field(v,l,'monthly',state)+'</td><td>'+field(v,l,'annual',state)+'</td></tr>').join('');
 const inc=v.included.map(l=>'<li><strong>'+esc(l.label)+'</strong>'+(l.comment?'<small>'+esc(l.comment)+'</small>':'')+' '+source(l.source)+'</li>').join('');
 const gaps=v.gaps.map(l=>'<li><strong>'+esc(l.label)+'</strong><small>'+esc(l.comment)+'</small> '+source(l.source)+'</li>').join('');
 const missing=v.missingAnnual.length, setup=state.scenario.renewal?0:state.scopeQuotes[v.id+':implementation']?.once??'';
 const yearKnown=v.knownAnnual+(v.setup||0);
 const yearFinal=v.annual!==null&&v.setup!==null;
 return '<article class="scope-vendor panel" style="--vendor:'+meta.color+'"><header><h3><span class="vendor-dot"></span>'+esc(meta.name)+'</h3><span class="scope-status '+(v.functionalComplete?'good':'warn')+'">'+esc(statusText(v))+'</span></header><div class="scope-vendor-kpis"><div><small>المجموع المعروف شهريًا</small><strong>'+money(v.knownMonthly)+'</strong></div><div><small>المجموع المعروف سنويًا</small><strong>'+money(v.knownAnnual)+'</strong></div></div><div class="scope-section-title">الاشتراك والإضافات المطلوبة</div><div class="scope-table-scroll"><table class="scope-line-table"><thead><tr><th>البند ومصدره</th><th>شهري (قبل الضريبة)</th><th>سنوي (قبل الضريبة)</th></tr></thead><tbody>'+rows+'</tbody></table></div><div class="scope-section-title">التطبيقات المشمولة دون رسم موديول مستقل</div><ul class="scope-compact-list">'+(inc||'<li>لا تطبيقات مختارة في هذه المجموعة.</li>')+'</ul>'+(gaps?'<div class="scope-gap-list"><div class="scope-section-title">فجوات تمنع المقارنة الكاملة</div><ul class="scope-compact-list">'+gaps+'</ul></div>':'')+(v.notes.length?'<p class="scope-fine">'+v.notes.map(esc).join(' · ')+'</p>':'')+'<details class="scope-warnings"><summary>شروط الأسعار والحدود</summary><ul class="scope-compact-list">'+v.warnings.map(w=>'<li>'+esc(w)+'</li>').join('')+'</ul></details><div class="scope-setup"><label>التنفيذ والترحيل والتدريب مرة واحدة (قبل الضريبة)<input class="scope-amount-input" type="number" min="0" step="0.01" inputmode="decimal" data-scope-key="'+v.id+':implementation" data-scope-cycle="once" value="'+esc(setup)+'" placeholder="عرض سعر" '+(state.scenario.renewal?'disabled':'')+'></label><div><small>'+(state.scenario.renewal?'سنة التجديد':'السنة الأولى')+' · '+(yearFinal?'التراخيص والتنفيذ المدخل':'الجزء المسعّر فقط')+'</small><strong>'+money(yearKnown)+'</strong><small>'+(!yearFinal?'التكلفة الكاملة غير مثبتة؛ لا تشمل المجهول.':'لا يشمل الأجهزة والاستهلاك والتكاليف غير المدخلة.')+'</small></div></div></article>';
}
export function renderScopePricing(state){
 const result=compareScope(state.scenario,state.required,state.overrides,state.scopeQuotes);
 if(result.errors.length)return '<div class="notice error" role="alert">'+result.errors.map(esc).join('<br>')+'</div>';
 const s=result.scenario,vs=result.vendors;
 const summary=vs.map(v=>{const meta=vendors.find(x=>x.id===v.id);return '<tr><th><span class="vendor-dot" style="--vendor:'+meta.color+'"></span>'+esc(meta.name)+'</th><td><strong>'+money(v.knownMonthly)+'</strong>'+(v.missingMonthly.length?' <small>+ بنود غير مسعّرة</small>':'')+'</td><td><strong>'+money(v.knownAnnual)+'</strong>'+(v.missingAnnual.length?' <small>+ بنود غير مسعّرة</small>':'')+'</td><td>'+money(v.knownAnnual/12)+'</td><td><span class="scope-status '+(v.functionalComplete?'good':'warn')+'">'+esc(statusText(v))+'</span>'+(v.gaps.length?'<small>التغطية الكاملة تحتاج إثباتًا</small>':'')+'</td></tr>';}).join('');
 return '<section class="panel scope-summary"><h3>المقارنة على النطاق المحدد</h3><p class="scope-fine">'+esc(state.required.length)+' وحدة مختارة · '+s.users+' مستخدمين · '+s.branches+' فروع بيع · '+s.warehouses+' مستودعات · '+(s.vat?'شامل 15% ضريبة تقديرية':'قبل الضريبة')+' · '+(result.needsSalla?'يشمل موصل سلة حيث يمكن تسعيره':'سلة خارج النطاق')+'</p><div class="scope-table-scroll"><table class="scope-summary-table"><thead><tr><th>النظام</th><th>شهري — الجزء المعروف</th><th>سنوي — الجزء المعروف</th><th>المعادل الشهري للسنوي</th><th>التغطية</th></tr></thead><tbody>'+summary+'</tbody></table></div><div class="scope-reference">مرجع Odoo Standard فقط (جميع المستخدمين Full): '+money(result.odooStandardReference.monthly)+' شهريًا / '+money(result.odooStandardReference.annual)+' سنويًا. لا يشمل External API أو Studio؛ ليس مكافئًا لـ Custom إذا كانت مطلوبة.</div><p class="scope-fine">لا ترتيب بحسب السعر: الرقم الأقل قد يكون مجرد اشتراك ناقص. المجهول لا يدخل كصفر، والسنوي قد يتضمن رسومًا لا تتاح بالفوترة الشهرية.</p></section><div class="scope-grid">'+vs.map(v=>details(v,state)).join('')+'</div>';
}
