import {copy,galleries} from './site-content.js';
const root=document.body.dataset.root||'./';
let language='en';
try {language=localStorage.getItem('portfolio-language')==='pl'?'pl':'en';} catch {}
const tr=key=>copy[key]?.[language==='pl'?1:0]??key;
const gallery=document.getElementById('screenshot-dialog');
let group='freight',imageIndex=0,opener=null;
function showScreenshot(index){const items=galleries[group].images;imageIndex=(index+items.length)%items.length;const item=items[imageIndex],image=document.getElementById('screenshot-image');image.src=root+'assets/screenshots/'+item.file;image.alt=tr(item.caption);document.getElementById('gallery-title').textContent=galleries[group].title+' · '+tr(item.label);document.getElementById('screenshot-caption').textContent=tr(item.caption);document.getElementById('gallery-position').textContent=`${imageIndex+1} / ${items.length}`;}
function setLanguage(value){language=value;document.documentElement.lang=value;try{localStorage.setItem('portfolio-language',value);}catch{}
 document.querySelectorAll('[data-i18n]').forEach(el=>{el.textContent=tr(el.dataset.i18n);});
 document.querySelectorAll('[data-i18n-aria]').forEach(el=>el.setAttribute('aria-label',tr(el.dataset.i18nAria)));
 document.querySelectorAll('[data-i18n-alt]').forEach(el=>el.alt=tr(el.dataset.i18nAlt));
 document.querySelectorAll('[data-language]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.language===value)));
 if(gallery.open)showScreenshot(imageIndex);
}
document.querySelectorAll('[data-language]').forEach(button=>button.addEventListener('click',()=>setLanguage(button.dataset.language)));
setLanguage(language);
document.querySelectorAll('[data-gallery]').forEach(button=>button.addEventListener('click',()=>{opener=button;group=button.dataset.gallery;showScreenshot(Number(button.dataset.image));gallery.showModal();document.body.classList.add('gallery-open');}));
document.getElementById('gallery-close').addEventListener('click',()=>gallery.close());
document.getElementById('gallery-previous').addEventListener('click',()=>showScreenshot(imageIndex-1));
document.getElementById('gallery-next').addEventListener('click',()=>showScreenshot(imageIndex+1));
gallery.addEventListener('close',()=>{document.body.classList.remove('gallery-open');opener?.focus();});
gallery.addEventListener('click',e=>{if(e.target!==gallery)return;const b=gallery.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)gallery.close();});
gallery.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();showScreenshot(imageIndex+(e.key==='ArrowLeft'?-1:1));});
const showcase=document.querySelector('.project-showcase');
if(showcase){const slides=[...showcase.querySelectorAll('.project-slide')];let current=0;function show(index){current=(index+slides.length)%slides.length;slides.forEach((s,i)=>s.hidden=i!==current);document.getElementById('project-position').textContent=`${String(current+1).padStart(2,'0')} / ${String(slides.length).padStart(2,'0')}`;}show(0);showcase.querySelector('.showcase-controls').hidden=slides.length<2;showcase.querySelectorAll('[data-project-step]').forEach(button=>button.addEventListener('click',()=>show(current+Number(button.dataset.projectStep))));showcase.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();show(current+(e.key==='ArrowLeft'?-1:1));});let touch=null;showcase.addEventListener('touchstart',e=>{touch=e.touches.length===1?{x:e.touches[0].clientX,y:e.touches[0].clientY}:null;},{passive:true});showcase.addEventListener('touchend',e=>{if(!touch)return;const x=e.changedTouches[0].clientX-touch.x,y=e.changedTouches[0].clientY-touch.y;touch=null;if(Math.abs(x)>50&&Math.abs(x)>Math.abs(y)*1.5)show(current+(x<0?1:-1));},{passive:true});}
