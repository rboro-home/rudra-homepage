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
    document.body.style.overflow = open ? 'hidden' : '';
    const esc = (e) => e.key === 'Escape' && setOpen(false);
    addEventListener('keydown', esc);
    return () => { removeEventListener('keydown', esc); document.body.style.overflow = ''; };
  }, [open]);
  const item = ([href, label]) => (
    <Link key={href} href={href} aria-current={path === href ? 'page' : undefined}>{label}</Link>
  );
  return (
    <header className={`site-head${open ? ' is-open' : ''}`}>
      <nav className="head-side" aria-label="Main">{nav.slice(0, 3).map(item)}</nav>
      <Link href="/" className="head-logo"><img src="/media/logo.webp" width="900" height="374" alt="Rudra Harmony, home" /></Link>
      <nav className="head-side head-right" aria-label="More">{nav.slice(3).map(item)}<Link className="pill pill-small" href="/booking">Book us</Link></nav>
      <button className="burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
      {open && <nav id="menu" className="overlay" aria-label="Menu">{item(['/', 'Home'])}{nav.map(item)}{item(['/booking', 'Book us'])}</nav>}
    </header>
  );
}
