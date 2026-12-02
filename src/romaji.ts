import {READINGS} from './data/readings';
import {esc} from './lib';
const normalized:Record<string,string>={};
for(const [jp,ro]of Object.entries(READINGS))normalized[jp.replace(/\s/g,'')]=ro;
const pattern=/[\u3040-\u30ff\u3400-\u9fff々ー]+(?:[ \u3000]+[\u3040-\u30ff\u3400-\u9fff々ー]+)*/g;
const hasJapanese=/[\u3041-\u3096\u30a1-\u30fa\u3400-\u9fff]/;
export const reading=(text:string)=>READINGS[text]??normalized[text.replace(/\s/g,'')]??'';
export function romajiLine(text:string,cls=''):string {
  return text?`<span class="romaji reading-line ${cls}" lang="ja-Latn"><span class="reading-label">Romaji</span>${esc(text).replace(/\n/g,'<br>')}</span>`:'';
}
/** Add paired, visible readings to Japanese fragments in explanations and rich lessons.
 * Existing hand-written example/vocabulary readings and explicit quiz readings are retained.
 * The original Japanese text is not rewritten or replaced with Latin text.
 */
export function addReadings(root:ParentNode) {
  const walker=document.createTreeWalker(root as Node,NodeFilter.SHOW_TEXT);
  const texts:Text[]=[];let n:Node|null;
  while(n=walker.nextNode()){
    if(!hasJapanese.test(n.textContent??''))continue;
    const el=n.parentElement;if(!el)continue;
    if(el.closest('script,style,svg,option,select,textarea,.romaji,.reading-ro,.inline-reading,[data-reading="manual"],.brand,.hero-art,.decor-cards,.art-caption'))continue;
    if(el.classList.contains('jp')&&el.parentElement?.querySelector(':scope > .romaji'))continue;
    texts.push(n as Text);
  }
  texts.forEach(node=>{
    const text=node.data;let pos=0,changed=false;const fragment=document.createDocumentFragment();
    for(const m of text.matchAll(pattern)){
      const ro=reading(m[0]);if(!ro)continue;
      fragment.append(text.slice(pos,m.index));
      const pair=document.createElement('span');pair.className='inline-reading';
      const jp=document.createElement('span');jp.className='reading-jp';jp.lang='ja';jp.textContent=m[0];
      const latin=document.createElement('span');latin.className='reading-ro';latin.lang='ja-Latn';latin.textContent=ro;
      pair.append(jp,latin);fragment.append(pair);pos=m.index!+m[0].length;changed=true;
    }
    if(changed){fragment.append(text.slice(pos));node.replaceWith(fragment);}
  });
}
