'use client';

import { ArrowRight, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';

const links = [
  ['Demo Websites', '/#demos'], ['Services', '/#services'], ['Pricing', '/#pricing'],
  ['Process', '/#process'], ['About', '/#about'], ['FAQ', '/#faq'],
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <a className="brand" href="/" aria-label="Northrise Web Studio home">
        <span className="brand-mark">N</span>
        <span>NORTHRISE <b>WEB STUDIO</b></span>
      </a>
      <nav className="desktop-nav" aria-label="Primary navigation">
        {links.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
      </nav>
      <a className="button button-small desktop-cta" href="/contact" data-track="header-cta">Start Your Website <ArrowRight size={15} /></a>
      <Sheet>
        <SheetTrigger render={<Button className="menu-button" variant="ghost" size="icon" aria-label="Open menu" />}><Menu /></SheetTrigger>
        <SheetContent className="mobile-sheet">
          <SheetHeader>
            <SheetTitle>NORTHRISE WEB STUDIO</SheetTitle>
            <SheetDescription>Web design for London, Ontario businesses and organizations.</SheetDescription>
          </SheetHeader>
          <nav className="mobile-nav" aria-label="Mobile navigation">
            {links.map(([label, href]) => (
              <SheetClose nativeButton={false} key={label} render={<a href={href} />}>{label}<ArrowRight size={16} /></SheetClose>
            ))}
            <SheetClose nativeButton={false} render={<a className="button" href="/contact" />}>Request a Website <ArrowRight size={16} /></SheetClose>
          </nav>
        </SheetContent>
      </Sheet>
    </header>
  );
}
