'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { nav } from '../lib/content';

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const esc = (e) => e.key === 'Escape' && setOpen(false);
    addEventListener('keydown', esc);
    return () => removeEventListener('keydown', esc);
  }, []);
  const items = [['/', 'Home'], ...nav];
  return (
    <header className={`site-head${open ? ' is-open' : ''}`}>
      <Link href="/" className="head-logo"><img src="/media/logo.webp" width="900" height="374" alt="Rudra Harmony, home" /></Link>
      <button className="burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
      <nav id="menu" aria-label="Main">
        {items.map(([href, label]) => <Link key={href} href={href} aria-current={path === href ? 'page' : undefined}>{label}</Link>)}
        <Link className="pill pill-small" href="/booking">Book us</Link>
      </nav>
    </header>
  );
}
