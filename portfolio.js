"use strict";
const localFile = location.protocol === "file:";
const root=document.body.dataset.root||'./';
let language='en';
try {language=localStorage.getItem('portfolio-language')==='pl'?'pl':'en';} catch {}
if (localFile) {
  const requested = new URLSearchParams(location.search).get("lang");
  if (requested === "pl" || requested === "en") language = requested;
}

// A file browser opens folders as directory listings and can isolate storage per file.
function updateFileLinks(lang) {
  for (const link of document.querySelectorAll('a[href]:not([href^="#"])')) {
    if (link.protocol !== "file:") continue;
    const url = new URL(link.href);
    if (url.pathname.endsWith("/")) url.pathname += "index.html";
    url.searchParams.set("lang", lang);
    link.href = url.href;
  }
}

const tr=key=>copy[key]?.[language==='pl'?1:0]??key;
const gallery=document.getElementById('screenshot-dialog');
let group='freight',imageIndex=0,opener=null;
function showScreenshot(index){const items=galleries[group].images;imageIndex=(index+items.length)%items.length;const item=items[imageIndex],image=document.getElementById('screenshot-image');image.src=root+'assets/screenshots/'+item.file;image.alt=tr(item.caption);document.getElementById('gallery-title').textContent=galleries[group].title+' · '+tr(item.label);document.getElementById('screenshot-caption').textContent=tr(item.caption);document.getElementById('gallery-position').textContent=`${imageIndex+1} / ${items.length}`;}
function setLanguage(value){language=value;document.documentElement.lang=value;try{localStorage.setItem('portfolio-language',value);}catch{}
 if (localFile) updateFileLinks(value);
 document.querySelectorAll('[data-i18n]').forEach(el=>{el.textContent=tr(el.dataset.i18n);});
 document.querySelectorAll('[data-i18n-content]').forEach(el=>el.content=tr(el.dataset.i18nContent));
 document.querySelectorAll('[data-i18n-role]').forEach(el=>el.setAttribute('aria-roledescription',tr(el.dataset.i18nRole)));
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
if (showcase) {
  const slides = [...showcase.querySelectorAll('.project-slide')];
  const position = document.getElementById('project-position');
  const pad = number => String(number).padStart(2, '0');
  let current = 0;

  function show(index) {
    // When a focused slide is hidden, keep keyboard focus on its equivalent link.
    const focusedLink = [...slides[current].querySelectorAll('a')].indexOf(document.activeElement);
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => { slide.hidden = i !== current; });
    position.textContent = `${pad(current + 1)} / ${pad(slides.length)}`;
    if (focusedLink >= 0) {
      slides[current].querySelectorAll('a')[focusedLink].focus({preventScroll: true});
    }
  }

  show(0);
  showcase.querySelector('.showcase-controls').hidden = slides.length < 2;
  showcase.querySelectorAll('[data-project-step]').forEach(button => {
    button.addEventListener('click', () => show(current + Number(button.dataset.projectStep)));
  });
  showcase.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    show(current + (event.key === 'ArrowLeft' ? -1 : 1));
  });

  let touch = null;
  showcase.addEventListener('touchstart', event => {
    touch = event.touches.length === 1 ? event.touches[0] : null;
  }, {passive: true});
  showcase.addEventListener('touchend', event => {
    if (!touch) return;
    const dx = event.changedTouches[0].clientX - touch.clientX;
    const dy = event.changedTouches[0].clientY - touch.clientY;
    touch = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) show(current + (dx < 0 ? 1 : -1));
  }, {passive: true});
}
