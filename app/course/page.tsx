import { Container, Section } from '@/components/ui';
import { ModuleCard } from '@/components/cards';
import { getAllModules } from '@/lib/modules';
export default function Page(){const modules=getAllModules();return <Container><Section><h1>The Living Course</h1><p>A 12-week guided course based on Old Questions for Modern Lives.</p><div className='mt-8 grid gap-4 md:grid-cols-2'>{modules.map(m=><ModuleCard key={m.slug} title={m.title} week={m.week} status={m.status} href={`/modules/${m.slug}`}/>)}</div></Section></Container>}
