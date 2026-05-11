import Link from 'next/link';import { BrandMark, Container } from './ui';
const links=[['Home','/'],['Book','/book'],['Course','/course'],['Membership','/membership'],['About','/about'],['Login','/login']];
export default function Header(){return <header className='border-b border-[var(--line)] bg-[var(--ivory)]/80'><Container><nav className='flex flex-wrap items-center justify-between gap-4 py-4'><BrandMark/><div className='flex gap-4 text-sm'>{links.map(([l,h])=><Link key={h} href={h}>{l}</Link>)}</div></nav></Container></header>}
