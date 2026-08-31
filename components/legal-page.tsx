import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';

export function LegalPage({eyebrow,title,intro,children}:{eyebrow:string;title:string;intro:string;children:React.ReactNode}){
  return <main><SiteHeader/><section className="legal-hero"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p>{intro}</p><span>Last updated: August 31, 2026</span></section><article className="legal-content">{children}<aside>This page is provided as a practical starting point and does not constitute legal advice. Northrise Web Studio should have its policies reviewed and adapted to the technologies and services used at launch.</aside></article><SiteFooter/></main>;
}
