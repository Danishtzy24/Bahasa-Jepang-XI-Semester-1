import {reading} from './romaji';
import {WORDS,CHAPTERS} from './data/course';
import {ERAS} from './data/history';
export interface Card { id:string; chapter:number; type:'kosakata'|'pola'|'sejarah'; front:string; ro:string; back:string; source:string; href:string; }
const vocabulary:Card[]=WORDS.map((w,i)=>({id:'w'+i,chapter:w.chapter,type:'kosakata',front:w.jp,ro:w.ro,back:w.id,source:w.chapter?'Bab '+w.chapter+' · '+w.category:'Pendukung soal · '+w.category,href:`#/bab/${w.chapter}/materi`}));
const patterns:Card[]=CHAPTERS.flatMap(c=>c.sections.flatMap(s=>(s.examples??[]).map((e,i)=>({id:`p${c.id}-${s.id}-${i}`,chapter:c.id,type:'pola' as const,front:e.jp,ro:e.ro,back:e.id,source:c.label+' · '+s.title,href:`#/bab/${c.id}/materi/${s.id}`}))));
const history:Card[]=ERAS.map(e=>({id:'h'+e.id,chapter:-1,type:'sejarah',front:e.jp,ro:reading(e.jp),back:e.date+' · '+e.title+'. '+e.text,source:'PPT Sejarah Jepang · slide '+e.slide,href:'#/sejarah/'+e.id}));
export const CARDS=[...vocabulary,...patterns,...history];
