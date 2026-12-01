import {sources} from './data.js';
export const escapeHTML=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function sourceLink(s,label='المصدر الرسمي ↗',className=''){
 if(!s)return '';
 if(s.linkCheck==='direct')return '<a class="'+escapeHTML(className)+'" href="'+escapeHTML(s.url)+'" target="_blank" rel="noopener noreferrer">'+escapeHTML(label)+'</a>';
 const id=Object.keys(sources).find(k=>sources[k]===s);
 return '<button type="button" class="exec-more '+escapeHTML(className)+'" data-source="'+escapeHTML(id)+'" title="تعذر فتح الرابط مباشرة أثناء التدقيق؛ عرض المرجع المحفوظ">'+escapeHTML(label.replace('↗','').trim())+' (عرض المرجع)</button>';
}
export function sourceAddress(s){
 if(s.linkCheck==='direct')return '<a class="source-url" href="'+escapeHTML(s.url)+'" target="_blank" rel="noopener noreferrer">'+escapeHTML(s.url)+'</a>';
 return '<div class="source-url">'+escapeHTML(s.url)+'</div><p class="muted">تعذر الوصول المباشر أثناء التدقيق. الرابط الأصلي محفوظ للرجوع إليه، ولا يُقدَّم على أنه رابط مضمون الفتح.</p><a class="button small subtle" href="https://www.google.com/search?q='+encodeURIComponent(s.url)+'" target="_blank" rel="noopener noreferrer">البحث عن المرجع الرسمي ↗</a>';
}
