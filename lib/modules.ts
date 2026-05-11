import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

export type ModuleData = {title:string;slug:string;week:number;question:string;duration:string;status:'available'|'coming-soon';quote:string;openingReflection:string;teaching:string;fromBook:string;modernLifeApplication:string;reflectionPractice:string;weeklyPractice:string;discussionQuestion:string;quoteCardText:string;summary?:string};
const dir = path.join(process.cwd(), 'content/modules');

export function getAllModules(): ModuleData[] {
  return fs.readdirSync(dir).map((f)=>parseModule(path.join(dir,f))).sort((a,b)=>a.week-b.week);
}
export function getModuleBySlug(slug:string){return getAllModules().find((m)=>m.slug===slug)}
function parseModule(filePath:string):ModuleData{
  const src=fs.readFileSync(filePath,'utf8');
  const {data,content}=matter(src);
  const sections=Object.fromEntries(content.split('\n## ').map((block,i)=>{if(i===0)return ['intro',block]; const [head,...rest]=block.split('\n'); return [head.trim(),rest.join('\n').trim()]}));
  return { ...(data as any),
    openingReflection: sections['Opening Reflection']||'',
    teaching: sections['The Teaching']||'',
    fromBook: sections['From the Book']||'From *Old Questions for Modern Lives*.',
    modernLifeApplication: sections['Modern Life Application']||'',
    reflectionPractice: sections['Reflection Practice']||'',
    weeklyPractice: sections['Weekly Practice']||'',
    discussionQuestion: sections['Discussion Question']||'',
    quoteCardText: sections['Quote Card Text']||data.quote||'',
    summary: sections['Summary']||''
  }
}
