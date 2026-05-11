import { notFound } from 'next/navigation';
import { Container, Section, Button } from '@/components/ui';
import { QuoteBlock, VideoPlaceholder, WorksheetDownload } from '@/components/cards';
import { getAllModules, getModuleBySlug } from '@/lib/modules';
export function generateStaticParams(){return getAllModules().map(m=>({slug:m.slug}))}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const m=getModuleBySlug(slug);if(!m||m.status!=='available') notFound();
return <Container><Section><h1>{m.title}</h1><p>Week {m.week} · {m.duration}</p><p className='mt-3'><strong>The Question:</strong> {m.question}</p><div className='my-5'><VideoPlaceholder/></div><h3>Opening Reflection</h3><p>{m.openingReflection}</p><h3 className='mt-4'>The Teaching</h3><p>{m.teaching}</p><h3 className='mt-4'>From the Book</h3><p>{m.fromBook}</p><h3 className='mt-4'>Modern Life Application</h3><p>{m.modernLifeApplication}</p><h3 className='mt-4'>Reflection Practice</h3><p>{m.reflectionPractice}</p><h3 className='mt-4'>Weekly Practice</h3><p>{m.weeklyPractice}</p><h3 className='mt-4'>Discussion Question</h3><p>{m.discussionQuestion}</p><h3 className='mt-4'>Quote Card Text</h3><QuoteBlock text={m.quoteCardText}/><div className='my-5'><WorksheetDownload/></div><Button href='/modules' variant='secondary'>Back to Modules</Button></Section></Container>}
