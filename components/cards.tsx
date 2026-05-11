import Link from 'next/link';
import { ReactNode } from 'react';
import { StatusBadge } from './ui';
export const QuoteBlock=({text}:{text:string})=><blockquote className='border-l-2 border-[var(--line)] pl-4 text-lg italic'>“{text}”</blockquote>;
export const ModuleCard=({title,week,status,href}:{title:string;week:number;status:string;href:string})=><div className='rounded-lg border border-[var(--line)] bg-white/60 p-5'><div className='flex justify-between'><p>Week {week}</p><StatusBadge status={status}/></div><h3 className='mt-2 text-xl'>{title}</h3>{status==='available'?<Link className='mt-3 inline-block underline' href={href}>Open Lesson</Link>:<p className='mt-3 text-sm text-[var(--muted)]'>Coming soon</p>}</div>;
export const MembershipTierCard=({name,price,items}:{name:string;price:string;items:string[]})=><div className='rounded-lg border border-[var(--line)] bg-white/70 p-6'><h3 className='text-2xl'>{name}</h3><p className='my-3 text-lg'>{price}</p><ul className='mb-5 list-disc space-y-1 pl-4 text-sm'>{items.map(i=><li key={i}>{i}</li>)}</ul><Link href='/subscribe' className='rounded bg-[var(--navy)] px-4 py-2 text-[var(--ivory)]'>Start Membership</Link></div>;
export const DashboardCard=({title,children}:{title:string;children:ReactNode})=><div className='rounded-lg border border-[var(--line)] bg-white/65 p-5'><h3 className='mb-2 text-lg'>{title}</h3>{children}</div>;
export const VideoPlaceholder=()=> <div className='rounded-lg border border-dashed border-[var(--line)] bg-white p-8 text-center'>Video placeholder</div>;
export const WorksheetDownload=()=> <div className='rounded-lg border border-dashed border-[var(--line)] p-4 text-sm'>Worksheet download placeholder</div>;
