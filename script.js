const root=document.documentElement, themeBtn=document.querySelector('.theme-toggle');
function setTheme(theme){root.dataset.theme=theme;themeBtn.textContent=theme==='dark'?'☀':'◐';themeBtn.setAttribute('aria-label',theme==='dark'?'Switch to light mode':'Switch to dark mode');try{localStorage.setItem('rr-theme',theme)}catch(e){}}
setTheme(root.dataset.theme||'light');themeBtn.addEventListener('click',()=>setTheme(root.dataset.theme==='dark'?'light':'dark'));
const nav=document.querySelector('#nav'),menu=document.querySelector('.menu-toggle');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation')}
menu.addEventListener('click',()=>{if(nav.classList.contains('open'))closeMenu();else{nav.classList.add('open');menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Close navigation')}});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
const filters=[...document.querySelectorAll('.filter')], pubs=[...document.querySelectorAll('.pub')],search=document.querySelector('#pub-search'),empty=document.querySelector('#no-pubs');
let active='all';
function renderPubs(){const term=search.value.toLowerCase().trim();let count=0;pubs.forEach(p=>{const match=(active==='all'||p.dataset.type===active)&&p.textContent.toLowerCase().includes(term);p.hidden=!match;if(match)count++});empty.hidden=count>0;}
filters.forEach(f=>f.addEventListener('click',()=>{active=f.dataset.filter;filters.forEach(x=>{x.classList.toggle('active',x===f);x.setAttribute('aria-pressed',String(x===f))});renderPubs()}));search.addEventListener('input',renderPubs);
const dialog=document.querySelector('#photo-dialog'),dialogImage=document.querySelector('#dialog-image'),caption=document.querySelector('#dialog-caption');
document.querySelectorAll('.gallery-item').forEach(button=>button.addEventListener('click',()=>{dialogImage.src=button.dataset.photo;dialogImage.alt=button.dataset.caption;caption.textContent=button.dataset.caption;dialog.showModal()}));
dialog.querySelector('button').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
if('IntersectionObserver' in window){const links=[...nav.querySelectorAll('a')];const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting)links.forEach(a=>a.classList.toggle('active',a.hash==='#'+entry.target.id))})},{rootMargin:'-20% 0px -65% 0px'});document.querySelectorAll('main section[id]').forEach(s=>observer.observe(s))}
