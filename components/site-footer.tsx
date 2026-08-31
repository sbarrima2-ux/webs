import { ArrowUpRight } from 'lucide-react';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <a className="brand brand-light" href="/"><span className="brand-mark">N</span><span>NORTHRISE <b>WEB STUDIO</b></span></a>
          <p>Professional websites for growing businesses.</p>
          <span>Based in London, Ontario.<br />Serving Ontario and Canada.</span>
        </div>
        <div><h3>Explore</h3><a href="/#work">Work</a><a href="/#services">Services</a><a href="/#pricing">Pricing</a><a href="/#process">Process</a><a href="/#about">About</a><a href="/contact">Contact</a></div>
        <div><h3>Services</h3><a href="/#services">Website Design</a><a href="/#services">Website Redesign</a><a href="/#services">E-Commerce</a><a href="/#care">Website Care</a><a href="/#services">Local SEO Foundations</a></div>
        <div><h3>Start</h3><a href="/contact">Project consultation <ArrowUpRight size={13} /></a><a href="/#review">Free website review <ArrowUpRight size={13} /></a><a href="/demo">Website demo <ArrowUpRight size={13} /></a><a href="/">EN</a><a href="/fr">FR</a></div>
      </div>
      <div className="footer-bottom"><span>© 2026 Northrise Web Studio. All rights reserved.</span><div><a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="/accessibility">Accessibility</a></div></div>
    </footer>
  );
}
