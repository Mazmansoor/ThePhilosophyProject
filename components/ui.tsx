import Link from 'next/link';
import { ReactNode } from 'react';
export const Container=({children}:{children:ReactNode})=><div className='mx-auto max-w-5xl px-4 sm:px-6'>{children}</div>;
export const Section=({children,className=''}:{children:ReactNode;className?:string})=><section className={`py-14 ${className}`}>{children}</section>;
export const BrandMark=()=> <div className='flex items-center gap-2'><span className='inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--line)] text-sm font-semibold'>M</span><span className='text-xs tracking-[0.2em]'>THE PHILOSOPHY PROJECT</span></div>;
export const Button=({href,children,variant='primary'}:{href:string;children:ReactNode;variant?:'primary'|'secondary'})=><Link href={href} className={`inline-block rounded-md px-5 py-3 text-sm ${variant==='primary'?'bg-[var(--navy)] text-[var(--ivory)]':'border border-[var(--line)] bg-white/60'}`}>{children}</Link>;
export const StatusBadge=({status}:{status:string})=><span className={`rounded-full px-3 py-1 text-xs ${status==='available'?'bg-[var(--navy)] text-[var(--ivory)]':'bg-gray-200 text-gray-600'}`}>{status==='available'?'Available':'Coming soon'}</span>;
