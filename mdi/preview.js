const find = selector => document.querySelector(selector);
const menu = find('#portal-menu');
function toggleMenu(open) {
  menu.classList.toggle('expanded',open);
  find('.menu-toggle').setAttribute('aria-expanded',String(open));
}
find('.menu-toggle').onclick=()=>toggleMenu(!menu.classList.contains('expanded'));
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleMenu(false)});
document.querySelectorAll('a[href^="#"]').forEach(link=>link.onclick=()=>{
  toggleMenu(false);
  menu.querySelectorAll('a').forEach(a=>a.hash===link.hash?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
});
const filters=[...document.querySelectorAll('.schedule-filters button')];
const cards=[...document.querySelectorAll('.choices button')];
const grid=find('.schedule-grid');
function select(i){
  grid.innerHTML=grids[i];
  filters.forEach((f,j)=>f.setAttribute('aria-pressed',String(i===j)));
  cards.forEach((c,j)=>c.setAttribute('aria-pressed',String(i===j+1)));
}
filters.forEach((f,i)=>f.onclick=()=>select(i));
cards.forEach((c,i)=>c.onclick=()=>{
  select(i+1);
  find('#kalendar-ramadhan').scrollIntoView();
});
grid.onclick=e=>{
  const day=e.target.closest('button');
  if(!day)return;
  find('dialog p').textContent=find('.schedule-filters [aria-pressed=true]').textContent+' · '+day.getAttribute('aria-label');
  find('dialog').showModal();
};

find('#panel-preview').onclick=()=>find('#panel-note').showModal();
