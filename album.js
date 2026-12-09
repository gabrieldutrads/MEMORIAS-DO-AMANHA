'use strict';
(()=>{
const titles=['Tudo começou com uma mensagem','O início da confiança','3 de dezembro de 2023 e 28 de janeiro de 2024','Entre risadas, brigas e lembranças','Nossa música','Eu acredito em você','Uma amizade para a vida inteira'];
const texts=chapters.flatMap((c,i)=>c[1].split('\n\n').map((t,j)=>[j?'':titles[i],t]));
const box=$('book');let flip,extra=[];
function page(cls,hard){const p=el('div',null,'pg '+cls);if(hard)p.dataset.density='hard';p.append(el('div',null,'in'));return p}
function photo(src,cap){const f=el('figure',null,'ph');const i=el('img');i.src=src;i.alt=cap||'Fotografia das amigas';i.loading='lazy';f.append(i);if(cap)f.append(el('figcaption',cap));return f}
function build(){
 const at=flip?flip.getCurrentPageIndex():0;if(flip)flip.destroy();
 const host=el('div');box.replaceChildren(host);
 const cover=page('cover',true);cover.firstChild.append(el('h3','Memórias do Amanhã'),photo(originals[0].src),el('span','Toque para abrir','tap'));
 const pages=[cover];
 texts.forEach(([t,x],i)=>{const p=page('v'+i%3);if(t)p.firstChild.append(el('h3',t));p.firstChild.append(photo(originals[(i+1)%originals.length].src),el('p',x));pages.push(p)});
 extra.forEach(m=>{const p=page('v1');p.firstChild.append(photo(m.src,m.cap),el('p','Uma nova memória ♡'));pages.push(p)});
 const end=page('cover',true);end.firstChild.append(el('h3','Memórias que ainda vamos viver'),el('span','♡','tap'));
 if(pages.length%2===0)pages.push(end);else{const b=page('v2');b.firstChild.append(photo(originals[0].src),el('p','♡'));pages.push(b,end)}
 host.append(...pages);
 if(!window.St){box.classList.add('plain');return}
 flip=new St.PageFlip(host,{width:360,height:540,size:'stretch',minWidth:280,maxWidth:460,minHeight:420,maxHeight:690,showCover:true,usePortrait:true,mobileScrollSupport:true,maxShadowOpacity:.5,flippingTime:matchMedia('(prefers-reduced-motion: reduce)').matches?1:1000,startPage:Math.min(at,pages.length-1)});
 flip.loadFromHTML(pages);
 const num=()=>$('page').textContent=`${flip.getCurrentPageIndex()+1} / ${flip.getPageCount()}`;flip.on('flip',num);num();
}
$('prev').onclick=()=>flip?.flipPrev();$('next').onclick=()=>flip?.flipNext();
box.onkeydown=e=>{if(e.key==='ArrowRight')flip?.flipNext();if(e.key==='ArrowLeft')flip?.flipPrev()};
build();
// Fotos salvas (locais ou Supabase) viram páginas novas
let t;new MutationObserver(()=>{clearTimeout(t);t=setTimeout(()=>{const known=new Set(originals.map(o=>o.src));extra=[...$('photos').querySelectorAll('figure')].map(f=>({src:f.querySelector('img').getAttribute('src'),cap:f.querySelector('figcaption').textContent})).filter(m=>!known.has(m.src)).reverse();build();
 const fresh=$('photos').querySelector('.fresh');if(fresh){fresh.classList.remove('fresh');glue(fresh.querySelector('img').src)}},300)}).observe($('photos'),{childList:true,subtree:true,characterData:true});
function glue(src){$('historia').scrollIntoView();flip?.turnToPage(flip.getPageCount()-3);const g=photo(src);g.classList.add('glue');document.body.append(g);setTimeout(()=>g.remove(),2200)}
})();
