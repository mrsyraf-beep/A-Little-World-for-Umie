
const $=s=>document.querySelector(s);
function toast(msg){const t=$('#toast');if(!t)return;t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),1900)}
function initMenu(){const menu=$('#sideMenu'),overlay=$('#menuOverlay');if(!menu)return;$('#menuBtn').addEventListener('click',()=>{menu.classList.add('open');overlay.classList.add('show')});$('#menuClose').addEventListener('click',close);overlay.addEventListener('click',close);function close(){menu.classList.remove('open');overlay.classList.remove('show')}menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',close))}
function footer(){const y=$('#year');if(y)y.textContent=new Date().getFullYear()}
document.addEventListener('DOMContentLoaded',()=>{initMenu();footer();document.querySelectorAll('.chapter').forEach(el=>{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')}),{threshold:.12});io.observe(el)})});
