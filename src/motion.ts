/* A small shared motion system. No timers per card, no animation framework. */
import {reduced} from './ui';
const OUT='cubic-bezier(.16,1,.3,1)';
const SOFT='cubic-bezier(.22,1,.36,1)';
let observer:IntersectionObserver|null=null;
const running=new WeakMap<Element,Animation>();
function play(el:Element,frames:Keyframe[],options:KeyframeAnimationOptions={}) {
  if(reduced())return;
  running.get(el)?.cancel();
  const a=el.animate(frames,{duration:520,easing:OUT,...options});
  running.set(el,a);
  a.finished.then(()=>{if(running.get(el)===a)running.delete(el);}).catch(()=>{});
  return a;
}
/** Dynamic results: a short entrance only on content that actually changed. */
export function contentIn(root:Element|null,kind:'list'|'card'|'feedback'|'question'='list',direction=1) {
  if(!root||reduced())return;
  if(kind==='card'){
    const card=root.querySelector('.flashcard')??root.firstElementChild;
    if(card)play(card,[{opacity:.15,transform:`translate3d(${direction*22}px,5px,0) rotate(${direction*.6}deg)`},{opacity:1,transform:'translate3d(0,0,0) rotate(0deg)'}],{duration:460});
    return;
  }
  if(kind==='feedback'){
    play(root,[{opacity:0,transform:'translate3d(0,8px,0)'},{opacity:1,transform:'translate3d(0,0,0)'}],{duration:380});
    const mark=root.querySelector('.ico');if(mark)play(mark,[{opacity:0,scale:'.6'},{opacity:1,scale:'1'}],{duration:440,delay:70});
    return;
  }
  const els=kind==='question'?[root]:Array.from(root.children).filter(e=>e.getBoundingClientRect().top<innerHeight+50).slice(0,15);
  els.forEach((el,i)=>play(el,[{opacity:0,transform:`translate3d(0,${kind==='question'?12:10}px,0)`},{opacity:1,transform:'translate3d(0,0,0)'}],{duration:kind==='question'?440:420,delay:Math.min(i*28,170)}));
}
/** An actual moving segment, not a flashing background after each click. */
export function syncSegments(root:ParentNode=document,instant=false) {
  root.querySelectorAll<HTMLElement>('.seg').forEach(seg=>{
    const track=seg.querySelector<HTMLElement>('.hs-track');
    const active=track?.querySelector<HTMLElement>('button[aria-pressed=true]');
    if(!track||!active)return;
    let ind=track.querySelector<HTMLElement>(':scope>.seg-ind');
    const fresh=!ind;
    if(!ind){ind=document.createElement('span');ind.className='seg-ind';ind.setAttribute('aria-hidden','true');track.prepend(ind);}
    seg.classList.add('has-motion');
    if(fresh||instant||reduced())ind.style.transition='none';
    ind.style.width=active.offsetWidth+'px';ind.style.height=active.offsetHeight+'px';
    ind.style.transform=`translate3d(${active.offsetLeft}px,${active.offsetTop}px,0)`;
    if(fresh||instant){void ind.offsetWidth;ind.style.transition='';}
  });
}
/** Scroll reveals are one-shot and restricted to structural units, never paragraphs. */
export function pageMotion(root:HTMLElement,animate=true) {
  observer?.disconnect();observer=null;
  syncSegments(root,true);
  if(reduced()||!animate)return;
  const targets=root.querySelectorAll<HTMLElement>('.hero-txt,.hero-art,.facts,.sec-head,.chapter-card,.learning-path>li,.study-tool,.history-feature,.source-banner,.page-head,.ch-hero,.inti-card,.rk>.blk,.rd-sec,.vocab-card,.era-article,.source-card,.quiz-intro,.flashcard-shell');
  observer=new IntersectionObserver(entries=>{
    const batch=entries.filter(e=>e.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top);
    batch.forEach((e,i)=>{
      observer?.unobserve(e.target);
      play(e.target,[{opacity:0,translate:'0 18px'},{opacity:1,translate:'0 0'}],{duration:650,delay:Math.min(i*55,180),fill:'backwards'});
    });
  },{threshold:.04,rootMargin:'0px 0px -20px 0px'});
  // Content remains visible if IntersectionObserver or animations are interrupted.
  targets.forEach(el=>{if(document.documentElement.classList.contains('route-vt')&&el.getBoundingClientRect().top<innerHeight)return;observer!.observe(el);});
}
let pressed:HTMLElement|null=null;
const interactive='button:not(:disabled),a[href],summary';
function release(){pressed?.classList.remove('is-pressed');pressed=null;}
document.addEventListener('pointerdown',e=>{
  if(e.button!==0)return;
  release();pressed=(e.target as Element).closest<HTMLElement>(interactive);
  if(pressed&&!pressed.classList.contains('rd-scrim'))pressed.classList.add('is-pressed');
},{capture:true,passive:true});
document.addEventListener('pointerup',release,{capture:true,passive:true});
document.addEventListener('pointercancel',release,{capture:true,passive:true});
addEventListener('blur',release);
document.addEventListener('keydown',e=>{if(!e.repeat&&(e.key===' '||e.key==='Enter')){const t=(e.target as Element).closest<HTMLElement>(interactive);if(t){release();pressed=t;t.classList.add('is-pressed');}}},true);
document.addEventListener('keyup',release,true);
// Run after the application's delegated click handler has updated aria-pressed.
document.addEventListener('click',e=>{if((e.target as Element).closest('.seg'))requestAnimationFrame(()=>syncSegments());});
let resizeFrame=0;addEventListener('resize',()=>{cancelAnimationFrame(resizeFrame);resizeFrame=requestAnimationFrame(()=>syncSegments(document,true));});
document.fonts.ready.then(()=>syncSegments(document,true));

matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',e=>{
  if(e.matches){observer?.disconnect();document.getAnimations().forEach(a=>a.cancel());release();}
});
