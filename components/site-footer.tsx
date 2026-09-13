import { ArrowUpRight } from 'lucide-react';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <a className="brand brand-light" href="/"><span className="brand-mark">N</span><span>NORTHRISE <b>WEB STUDIO</b></span></a>
          <p>Web design and digital solutions for local businesses and organizations.</p>
          <span>Based in London, Ontario, Canada.<br />Serving London and communities across Ontario.</span>
        </div>
        <div><h3>Explore</h3><a href="/#demos">Demo Websites</a><a href="/#services">Services</a><a href="/#pricing">Pricing</a><a href="/#process">Process</a><a href="/#about">About</a><a href="/contact">Contact</a></div>
        <div><h3>Services</h3><a href="/#services">Website Design</a><a href="/#services">Website Redesign</a><a href="/#services">E-Commerce</a><a href="/#care">Website Care</a><a href="/#services">Local SEO Foundations</a></div>
        <div><h3>Start</h3><a href="/contact">Discuss your project <ArrowUpRight size={13} /></a><a href="/#review">Free website review <ArrowUpRight size={13} /></a><a href="/demo">View demo websites <ArrowUpRight size={13} /></a><a href="/">EN</a><a href="/fr">FR</a></div>
      </div>
      <div className="footer-bottom"><span>© 2026 Northrise Web Studio. All rights reserved.</span><div><a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="/accessibility">Accessibility</a></div></div>
    </footer>
  );
}
