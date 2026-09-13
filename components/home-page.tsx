'use client';

import { FormEvent, useMemo, useState } from 'react';
import {
  ArrowDown, ArrowRight, BarChart3, BookOpen, Bot, CalendarCheck, Check, CheckCircle2, ChevronLeft,
  Clock, Code2, GalleryHorizontalEnd, Globe2, Images, LayoutDashboard, MapPin, MessageCircle,
  Monitor, MousePointerClick, Phone, Quote, Search, Send, ShieldCheck, ShoppingBag, Smartphone,
  Sparkles, Star, Store, Tablet, WandSparkles, X, Zap,
} from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Textarea } from '@/components/ui/textarea';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { industries, IndustryKey, WebsitePreview } from '@/components/website-preview';

const problems = [
  ['No website','Customers cannot easily understand your business.',Globe2],
  ['Outdated website','An outdated website can make a good business look outdated too.',Clock],
  ['Poor mobile experience','If your website is difficult to use on a phone, visitors leave.',Smartphone],
  ['No clear next step','Visitors should immediately know how to call, book or request a quote.',MousePointerClick],
  ['Hard to find','Poor structure makes it harder for search engines and customers to understand you.',Search],
  ['Social media only','Social media matters, but your website is the digital home you control.',MessageCircle],
];

const projects: { industry: IndustryKey; title: string; type: string; goal: string; features: string[]; screenshot: string; mobileScreenshot: string; demoPath: string; deployment: string }[] = [
  { industry:'contractor', title:'Forest City Build Co.', type:'Construction & Home Services, London, Ontario', goal:'A conversion-focused home services demo built to showcase craftsmanship and generate qualified quote requests.', features:['Project gallery','Service pages','Quote form','Service areas'], screenshot:'/portfolio/forest-city-build-desktop.webp', mobileScreenshot:'/portfolio/forest-city-build-mobile.webp', demoPath:'/demo?business=contractor', deployment:'Clean demo route' },
  { industry:'restaurant', title:'Thames Table', type:'Restaurant, London, Ontario', goal:'A polished restaurant demo that helps guests explore the menu, see the atmosphere and reserve a table.', features:['Mobile menu','Reservations','Food gallery','Hours & location'], screenshot:'/portfolio/thames-table-desktop.webp', mobileScreenshot:'/portfolio/thames-table-mobile.webp', demoPath:'/demo?business=restaurant', deployment:'Clean demo route' },
  { industry:'professional', title:'Middlesex Advisory Group', type:'Professional Services, London, Ontario', goal:'A confident professional services demo designed to communicate expertise and encourage consultations.', features:['Expertise pages','Team profiles','Resources','Consultation form'], screenshot:'/portfolio/middlesex-advisory-desktop.webp', mobileScreenshot:'/portfolio/middlesex-advisory-mobile.webp', demoPath:'/demo?business=professional', deployment:'Clean demo route' },
  { industry:'nonprofit', title:'Harbourlight Community Network', type:'Nonprofit & Community Organization', goal:'An accessible community demo that explains programs, shows impact and makes it easy to volunteer or support the mission.', features:['Program pages','Impact stories','Volunteer form','Donation pathway'], screenshot:'/portfolio/harbourlight-community-desktop.webp', mobileScreenshot:'/portfolio/harbourlight-community-mobile.webp', demoPath:'/demo?business=nonprofit', deployment:'Clean demo route' },
  { industry:'retail', title:'North Market Goods', type:'Retail, London, Ontario', goal:'A modern retail storefront demo designed for product discovery, local pickup and a simple path to purchase.', features:['Product catalogue','Collections','Local pickup','Email signup'], screenshot:'/portfolio/north-market-goods-desktop.webp', mobileScreenshot:'/portfolio/north-market-goods-mobile.webp', demoPath:'/demo?business=retail', deployment:'Clean demo route' },
  { industry:'beauty', title:'Cedar & Steel Barbers', type:'Beauty & Barbershop, London, Ontario', goal:'A premium booking-led demo that presents services, pricing and style work clearly on every device.', features:['Online booking','Service pricing','Style gallery','Team profiles'], screenshot:'/portfolio/cedar-steel-barbers-desktop.webp', mobileScreenshot:'/portfolio/cedar-steel-barbers-mobile.webp', demoPath:'/demo?business=beauty', deployment:'Clean demo route' },
];

const featuredProject = projects[0];

const socialLinks = [
  { label:'Facebook', href:'https://www.facebook.com/profile.php?id=61594007353216', Icon:MessageCircle, status:'Professional profile' },
  { label:'GitHub', href:'https://github.com/sbarrima2-ux', Icon:Code2, status:'Project source' },
  { label:'LinkedIn', href:'', Icon:Globe2, status:'Link available on request' },
  { label:'Instagram', href:'', Icon:Images, status:'Link available on request' },
];

const services = [
  ['Website Design','Custom, modern website experiences designed around your business.',WandSparkles],
  ['Website Development','Responsive websites that work beautifully on every screen.',Code2],
  ['Website Redesign','Turn an outdated website into a modern business asset.',Sparkles],
  ['Local Business Websites','Built around the needs of local service businesses.',MapPin],
  ['Lead Generation','Clear forms, calls to action and conversion paths.',MousePointerClick],
  ['Online Booking','Connect appointment scheduling where it makes sense.',CalendarCheck],
  ['E-Commerce','Professional online stores for businesses ready to sell.',ShoppingBag],
  ['Local SEO Foundations','Help search engines understand your business and location.',Search],
  ['Google Maps','Help customers find your location quickly.',Globe2],
  ['Analytics','Understand how people use your website.',BarChart3],
  ['Website Maintenance','Keep your site secure, current and professional.',ShieldCheck],
  ['AI Integrations','Useful assistants, intelligent forms and practical automations.',Bot],
];

const packages = [
  { name:'Essential', price:'$895', suffix:'CAD · ONE-TIME', best:'New businesses and professionals needing a polished online presence.', cta:'Get Started', featured:false, items:['1 professionally designed landing page','Up to 7 homepage sections','Mobile responsive design','Contact form & click-to-call','Social links & Google Maps','Basic SEO setup','SSL setup assistance','One revision round','Launch support'] },
  { name:'Business', price:'$1,495', suffix:'CAD · ONE-TIME', best:'Perfect for most local businesses that need a complete lead-generating website.', cta:'Build My Business Website', featured:true, items:['Everything in Essential','Up to 5 custom pages','Custom contact or quote form','Testimonials & image gallery','Lead-generation structure','Local SEO foundations','Google Analytics integration','Two revision rounds','Launch assistance'] },
  { name:'Growth', price:'$2,495', suffix:'CAD · ONE-TIME', best:'Growing businesses that need more pages, content and functionality.', cta:'Grow My Business', featured:false, items:['Everything in Business','Up to 10 pages','Advanced service pages','Portfolio or project showcase','Booking & advanced forms','Blog or news capability','Enhanced SEO structure','Three revision rounds','30 days minor support'] },
  { name:'E-Commerce', price:'$3,995', prefix:'Starting at', suffix:'CAD', best:'Businesses ready to sell products or services online.', cta:'Request E-Commerce Quote', featured:false, items:['Professional online store','Product catalogue & pages','Shopping cart & checkout','Payment gateway integration','Shipping configuration','Order management setup','Basic store training','E-commerce SEO foundations','Analytics integration'] },
];

const process = [
  ['01','Discover','We learn about your business, customers, competitors and goals.'],
  ['02','Plan','We map the pages, content and customer journey.'],
  ['03','Design','We create a visual direction tailored to your business.'],
  ['04','Build','We turn the approved direction into a responsive website.'],
  ['05','Refine','You review the site and we make the included revisions.'],
  ['06','Launch','We test, connect the domain and take your website live.'],
  ['07','Support','Website Care is available when you want ongoing help.'],
];

const features = [
  ['Call Now',Phone],['Request a Quote',Quote],['Online Booking',CalendarCheck],['Contact Form',Send],
  ['Google Maps',MapPin],['Testimonials',Star],['Photo Gallery',Images],['FAQ',MessageCircle],
  ['Service Pages',LayoutDashboard],['Newsletter',BookOpen],['Live Chat',MessageCircle],['Business Hours',Clock],
  ['Google Reviews',Star],['Video',Monitor],['Online Payments',ShoppingBag],['E-Commerce',Store],
  ['Social Media',Globe2],['Analytics',BarChart3],['Multilingual',Globe2],
];

const faqs = [
  ['How much does a website cost?','Projects start at $895 CAD for an Essential one-page website. Most local businesses choose the $1,495 Business package.'],
  ['What is included in the $1,495 Business Website?','Up to five custom pages, mobile design, a quote or contact form, gallery, testimonials, Google Maps, calls to action, analytics basics, local SEO foundations, two revision rounds and launch help.'],
  ['How long does a website project usually take?','Timing depends on the size of the site, content readiness and feedback speed. We will agree on a realistic schedule before work begins.'],
  ['Do I need to have my own domain?','No. A domain is your website address, and we can help you choose, purchase and connect one.'],
  ['Do I need hosting?','Yes. Hosting is where your website lives online. We can help select and configure the right option, or include it with an eligible care plan.'],
  ['Can you help me purchase my domain?','Yes. We will help you choose a suitable domain and make sure ownership remains clear. Domain fees are separate.'],
  ['Can you redesign my current website?','Yes. We can keep what is useful, improve what is not and create a stronger experience around your current goals.'],
  ['Will my website work on mobile phones?','Yes. Every Northrise Web Studio website is intentionally designed for desktop, tablet and mobile.'],
  ['Can customers book online?','Yes. Booking can be integrated into your website when it fits your business.'],
  ['Can you build an online store?','Yes. E-commerce projects start at $3,995 CAD and are quoted based on products, payments, shipping and integrations.'],
  ['Can you create a bilingual website?','Yes. An additional language starts at $350 CAD. Professionally reviewed translations are strongly recommended.'],
  ['Can you integrate Google Maps?','Yes. Google Maps integration is included in the Essential and larger packages where relevant.'],
  ['Can you connect my social media?','Yes. Your site can link to and work alongside your social profiles.'],
  ['Can you help with website content?','Yes. Basic copy optimization is included in Growth; full copywriting is available by custom quote.'],
  ['Can I update the website later?','Yes. We can discuss the best editing setup for your site and provide training when included.'],
  ['Do you provide maintenance?','Yes. Website Care is $79/month and Care Plus is $149/month.'],
  ['What happens after my website launches?','We complete launch checks and provide included support. Ongoing updates and monitoring are available through a care plan.'],
  ['How many revisions are included?','Essential includes one round, Business two rounds and Growth three rounds. Additional work can be quoted clearly.'],
  ['How do payments work?','Projects under $1,000 use 50% to begin and 50% before launch. Larger projects use 50% to begin, 25% after design approval and 25% before launch.'],
  ['What if I do not know which website I need?','That is normal. Use the website planner or book a consultation and we will help you choose a sensible starting point.'],
];

function track(event: string, details: Record<string,string> = {}) {
  if (typeof window !== 'undefined') {
    const target = window as typeof window & { dataLayer?: Record<string,string>[] };
    target.dataLayer = target.dataLayer || [];
    target.dataLayer.push({ event, ...details });
  }
}

async function sendLead(payload: Record<string, unknown>) {
  const response = await fetch('/api/leads', { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(payload) });
  if (!response.ok) throw new Error('Could not send request');
}

function SectionHead({ eyebrow, title, copy, light = false }: { eyebrow:string; title:string; copy?:string; light?:boolean }) {
  return <div className={`section-head ${light ? 'section-head-light' : ''}`}><p className="eyebrow">{eyebrow}</p><h2>{title}</h2>{copy && <p>{copy}</p>}</div>;
}

function BeforeAfter() {
  const [split,setSplit] = useState(54);
  return (
    <div className="ba-wrap">
      <div className="ba-window">
        <div className="ba-after">
          <div className="ba-nav"><strong>NORTHLINE</strong><span>Services&nbsp;&nbsp; Projects&nbsp;&nbsp; Reviews</span><b>Request a Quote</b></div>
          <div className="ba-hero"><small>LOCAL CONSTRUCTION · LONDON, ON</small><h3>Built right.<br />Built to last.</h3><span className="ba-cta">Request a Quote <ArrowRight size={12}/></span><div className="ba-trust"><span>Licensed & insured</span><span>Clear estimates</span><span>Local service</span></div></div>
        </div>
        <div className="ba-before" style={{clipPath:`inset(0 ${100-split}% 0 0)`}}>
          <div className="old-nav"><b>Northline Contracting</b><span>HOME | ABOUT | SERVICES | CONTACT US</span></div>
          <div className="old-hero"><h3>WELCOME TO OUR WEBSITE!!!</h3><p>We do all types of renovations and construction. Call us for more information about our many services.</p><small>Call: 555-0123</small><div><span>Click here</span><span>Learn More</span></div></div>
        </div>
        <span className="ba-divider" style={{left:`${split}%`}}><i /><b>{split < 50 ? 'BEFORE' : 'AFTER'}</b></span>
        <span className="ba-label ba-label-left">BEFORE</span><span className="ba-label ba-label-right">AFTER</span>
      </div>
      <div className="ba-control"><span>Outdated</span><Slider aria-label="Compare before and after website" value={[split]} min={14} max={86} onValueChange={(value)=>setSplit(Array.isArray(value) ? value[0] : Number(value))} /><span>Professional</span></div>
    </div>
  );
}

function IndustryDemo() {
  const [selected,setSelected] = useState<IndustryKey>('contractor');
  const item = industries[selected];
  return (
    <div className="industry-demo">
      <div className="industry-tabs" role="tablist" aria-label="Choose a business industry">
        {(Object.keys(industries) as IndustryKey[]).map(key => <button role="tab" aria-selected={selected===key} key={key} onClick={()=>setSelected(key)}>{industries[key].label}</button>)}
      </div>
      <div className="industry-stage">
        <WebsitePreview industry={selected} />
        <div className="strategy-panel">
          <p className="panel-kicker">STRATEGY SNAPSHOT</p><h3>{item.label}</h3>
          <div><span>Primary CTA</span><strong>{item.cta}</strong></div>
          <div><span>Recommended pages</span><p>{item.pages.join(' · ')}</p></div>
          <div><span>Important features</span><ul>{item.features.map(f=><li key={f}><Check size={13}/>{f}</li>)}</ul></div>
          <div><span>Customer journey</span><p>{item.journey}</p></div>
        </div>
      </div>
    </div>
  );
}

function DeviceShowcase() {
  const [device,setDevice] = useState<'desktop'|'tablet'|'mobile'>('desktop');
  return <div className="device-showcase"><div className="device-tabs" role="tablist" aria-label="Preview device"><button onClick={()=>setDevice('desktop')} aria-selected={device==='desktop'}><Monitor/>Desktop</button><button onClick={()=>setDevice('tablet')} aria-selected={device==='tablet'}><Tablet/>Tablet</button><button onClick={()=>setDevice('mobile')} aria-selected={device==='mobile'}><Smartphone/>Mobile</button></div><div className="device-canvas"><WebsitePreview industry="automotive" device={device}/></div></div>;
}

function FeatureShowcase() {
  const [selected,setSelected] = useState(0);
  const [label,Icon] = features[selected];
  return <div className="feature-showcase"><div className="feature-grid">{features.map(([name,FeatureIcon],i)=><button aria-pressed={selected===i} key={name as string} onClick={()=>setSelected(i)}><FeatureIcon/><span>{name as string}</span></button>)}</div><div className="feature-live"><p className="panel-kicker">LIVE EXAMPLE</p><div className="feature-demo-icon"><Icon/></div><h3>{label as string}</h3>{label==='Call Now' ? <div className="demo-action"><Phone/> Call (519) •••-••••</div> : label==='Request a Quote' ? <div className="mini-form"><span>Your project</span><span>Desired timeline</span><b>Request my quote</b></div> : label==='Online Booking' ? <div className="mini-calendar"><b>Choose a time</b><div><span>9:00</span><span className="active">10:30</span><span>1:00</span></div></div> : label==='Google Maps' ? <div className="mini-map"><MapPin/><span>London, Ontario</span></div> : <div className="mini-feature"><CheckCircle2/><p>This feature would be styled and configured around the way your customers take action.</p></div>}</div></div>;
}

const plannerQuestions = [
  { key:'industry', question:'What type of business do you have?', options:['Restaurant','Contractor','Automotive','Cleaning','Beauty','Real Estate','Retail','Consulting','Professional Services','Other'] },
  { key:'current', question:'Do you currently have a website?', options:['Yes','No'] },
  { key:'goal', question:'What is your main goal?', options:['Get more calls','Generate leads','Book appointments','Sell products','Show my work','Build credibility','Improve my online presence'] },
  { key:'need', question:'What do you need?', options:['1-page website','Business website','Advanced website','Online store','Website redesign','Not sure'] },
  { key:'features', question:'What features interest you?', multi:true, options:['Booking','Quote forms','Google Maps','Gallery','Reviews','Online payments','Blog','Multiple languages','AI functionality'] },
  { key:'timeline', question:'When would you like to launch?', options:['As soon as possible','Within 30 days','1 to 3 months','Just researching'] },
];

function WebsitePlanner() {
  const [step,setStep] = useState(0);
  const [answers,setAnswers] = useState<Record<string,string|string[]>>({features:[]});
  const [details,setDetails] = useState({name:'',business:'',email:'',phone:''});
  const [status,setStatus] = useState<'idle'|'sending'|'sent'|'error'>('idle');
  const question = plannerQuestions[step];
  const recommendation = useMemo(()=>{
    if (answers.need==='Online store' || answers.goal==='Sell products') return packages[3];
    const featureCount = (answers.features as string[] || []).length;
    if (answers.need==='Advanced website' || featureCount>=5 || (answers.features as string[] || []).includes('Blog')) return packages[2];
    if (answers.need==='1-page website' && featureCount<=2) return packages[0];
    return packages[1];
  },[answers]);
  const choose = (value:string) => {
    if (question.multi) {
      const current = answers[question.key] as string[] || [];
      setAnswers({...answers,[question.key]:current.includes(value) ? current.filter(v=>v!==value) : [...current,value]});
    } else { setAnswers({...answers,[question.key]:value}); setTimeout(()=>setStep(Math.min(step+1,plannerQuestions.length)),180); }
  };
  const submit = async (e:FormEvent) => { e.preventDefault(); setStatus('sending'); try { await sendLead({type:'website-planner',source:'Homepage planner',package:recommendation.name,...answers,...details}); track('website_planner_completed',{package:recommendation.name}); setStatus('sent'); } catch { setStatus('error'); } };
  if (status==='sent') return <div className="planner-success"><CheckCircle2/><p className="eyebrow">REQUEST RECEIVED</p><h3>We have a starting point.</h3><p>Thanks, {details.name}. We’ll review your answers and contact you to discuss the right solution for {details.business || 'your business'}.</p><a className="button" href="#pricing">Review packages <ArrowRight/></a></div>;
  return <div className="planner-card"><div className="planner-top"><span>WEBSITE PLANNER</span><b>{Math.min(step+1,7)} / 7</b></div><div className="planner-progress"><i style={{width:`${((step+1)/7)*100}%`}}/></div>{step < plannerQuestions.length ? <div className="planner-question"><p className="step-label">QUESTION {step+1}</p><h3>{question.question}</h3><div className="option-grid">{question.options.map(option=>{const active=question.multi ? (answers[question.key] as string[] || []).includes(option) : answers[question.key]===option; return <button key={option} aria-pressed={active} onClick={()=>choose(option)}>{active ? <CheckCircle2/> : <span/>}{option}</button>})}</div><div className="planner-nav"><Button variant="ghost" disabled={step===0} onClick={()=>setStep(step-1)}><ChevronLeft/>Back</Button>{question.multi && <Button onClick={()=>setStep(step+1)}>Continue<ArrowRight/></Button>}</div></div> : <form className="planner-final" onSubmit={submit}><div><p className="eyebrow">BASED ON YOUR ANSWERS</p><h3>{recommendation.name} <span>{recommendation.prefix && `${recommendation.prefix} `}{recommendation.price}</span></h3><p>This may be the best starting point. It is not a final quote.</p></div><div className="planner-fields"><label>Name<Input required value={details.name} onChange={e=>setDetails({...details,name:e.target.value})}/></label><label>Business<Input required value={details.business} onChange={e=>setDetails({...details,business:e.target.value})}/></label><label>Email<Input required type="email" value={details.email} onChange={e=>setDetails({...details,email:e.target.value})}/></label><label>Phone<Input required type="tel" value={details.phone} onChange={e=>setDetails({...details,phone:e.target.value})}/></label></div>{status==='error' && <p className="form-error">Something went wrong. Please try again.</p>}<Button className="submit-button" type="submit" disabled={status==='sending'}>{status==='sending'?'Sending…':'Send My Website Request'}<Send/></Button><button className="planner-back" type="button" onClick={()=>setStep(5)}>← Change answers</button></form>}</div>;
}

function ReviewForm() {
  const [status,setStatus] = useState<'idle'|'sending'|'sent'|'error'>('idle');
  const [data,setData] = useState({url:'',name:'',business:'',email:'',phone:''});
  const submit = async (e:FormEvent) => { e.preventDefault(); setStatus('sending'); try { await sendLead({type:'website-review',source:'Homepage review form',...data}); track('website_review_requested'); setStatus('sent'); } catch { setStatus('error'); } };
  if(status==='sent') return <div className="review-success"><CheckCircle2/><h3>Your review request is in.</h3><p>We’ll take a genuine look at your website and contact you with the next step.</p></div>;
  return <form className="review-form" onSubmit={submit}><label className="full">Current website URL<Input required type="url" placeholder="https://yourbusiness.ca" value={data.url} onChange={e=>setData({...data,url:e.target.value})}/></label><label>Name<Input required value={data.name} onChange={e=>setData({...data,name:e.target.value})}/></label><label>Business name<Input required value={data.business} onChange={e=>setData({...data,business:e.target.value})}/></label><label>Email<Input required type="email" value={data.email} onChange={e=>setData({...data,email:e.target.value})}/></label><label>Phone<Input required type="tel" value={data.phone} onChange={e=>setData({...data,phone:e.target.value})}/></label>{status==='error'&&<p className="form-error full">Could not send. Please try again.</p>}<Button className="review-submit full" type="submit" disabled={status==='sending'}>{status==='sending'?'Sending…':'Request My Free Website Review'}<ArrowRight/></Button></form>;
}

export function HomePage() {
  return <main>
    <SiteHeader />
    <section className="hero" id="top">
      <div className="hero-copy"><p className="eyebrow">WEB DESIGNER & DIGITAL SOLUTIONS CREATOR · LONDON, ONTARIO</p><h1>Professional Websites for <span>Local Businesses Ready to Grow.</span></h1><p className="lede">I help businesses, entrepreneurs and community organizations create modern, responsive and user-friendly websites that build trust and turn visitors into inquiries.</p><div className="hero-actions"><a className="button" href="/contact" onClick={()=>track('consultation_requested',{source:'Hero'})}>Start Your Website <ArrowRight/></a><a className="button button-ghost" href="#demos">View Demo Websites</a></div><p className="reassurance"><Check/> Professional design. Mobile ready. SEO foundations. Clear, local support.</p><div className="location-note"><MapPin/> Based in London, Ontario, Canada. Serving London and communities across Ontario.</div></div>
      <div className="hero-stage"><WebsitePreview industry="contractor"/><div className="hero-phone"><WebsitePreview industry="restaurant" compact device="mobile"/></div><span className="float-card card-one"><Zap/> Fast loading</span><span className="float-card card-two"><Search/> SEO ready</span><span className="float-card card-three"><MousePointerClick/> Built to convert</span></div>
    </section>

    <section className="signal-strip" aria-label="Website benefits">{['Custom design','Mobile-first','SEO-ready','Fast & secure','Built for business'].map((signal,i)=><span key={signal}><i>{String(i+1).padStart(2,'0')}</i>{signal}</span>)}</section>

    <section className="section problem-section"><SectionHead eyebrow="THE DIGITAL FIRST IMPRESSION" title="Your Customers Are Already Looking Online." copy="Before calling, booking or visiting, customers often check your online presence. What they find can influence whether they choose you or your competitor."/><div className="problem-grid">{problems.map(([title,copy,Icon],i)=><article key={title as string}><span>0{i+1}</span><Icon/><h3>{title as string}</h3><p>{copy as string}</p></article>)}</div><p className="section-statement">Your website should build confidence <em>before</em> you ever speak to the customer.</p></section>

    <section className="section ba-section"><SectionHead eyebrow="BEFORE → AFTER" title="A Better Website Changes How People See Your Business." copy="Drag the control to compare an outdated contractor website with a clearer, more professional experience."/><BeforeAfter/><div className="center-copy"><p>Great web design isn’t just about making something prettier. It makes your business easier to understand, easier to trust and easier to contact.</p><a className="button" href="/contact?service=redesign">Upgrade My Website <ArrowRight/></a></div></section>

    <section className="section work-section" id="demos">
      <SectionHead eyebrow="SELECTED DEMO WEBSITES" title="Real Websites Concepts, Shown With Current Screenshots." copy="These are fictional demo businesses and portfolio concepts built to show what a local business website can look like. No private client names, client links or confidential information are displayed."/>
      <article className="featured-project">
        <div className="featured-visual">
          <div className="laptop-frame">
            <div className="browser-dots"><span/><span/><span/><small>{featuredProject.deployment}</small></div>
            <img src={featuredProject.screenshot} alt={`${featuredProject.title} desktop homepage screenshot`} loading="eager" />
          </div>
          <div className="phone-frame">
            <img src={featuredProject.mobileScreenshot} alt={`${featuredProject.title} mobile homepage screenshot`} loading="eager" />
          </div>
        </div>
        <div className="featured-copy">
          <p className="eyebrow">FEATURED PROJECT</p>
          <h3>{featuredProject.title}</h3>
          <span>{featuredProject.type}</span>
          <p>{featuredProject.goal}</p>
          <div className="feature-pills">{featuredProject.features.map(f=><small key={f}><Check size={13}/>{f}</small>)}</div>
          <a className="button" href={featuredProject.demoPath}>View Live Demo <ArrowRight/></a>
        </div>
      </article>
      <div className="portfolio-grid">{projects.map((project,i)=><article className="project-card" key={project.title}>
        <div className="concept-badge">FICTIONAL DEMO</div>
        <div className="project-mockup screenshot-mockup">
          <div className="browser-dots"><span/><span/><span/><small>{project.deployment}</small></div>
          <img src={project.screenshot} alt={`${project.title} desktop homepage screenshot`} loading={i<2?'eager':'lazy'} />
          <div className="project-mobile screenshot-phone"><img src={project.mobileScreenshot} alt={`${project.title} mobile homepage screenshot`} loading="lazy" /></div>
        </div>
        <div className="project-meta"><span>0{i+1} · {project.type}</span><h3>{project.title}</h3><p>{project.goal}</p><div>{project.features.map(f=><small key={f}><Check size={12}/>{f}</small>)}</div><a className="project-demo-link" href={project.demoPath} aria-label={`View the ${project.title} demo`}>View Demo <ArrowRight/></a></div>
      </article>)}</div>
      <div className="demo-section-cta"><p>Every screenshot is from the current demo pages in this portfolio. Demos use clean internal routes and do not expose private client websites.</p><a className="button button-dark" href="/demo">View Demo Websites <ArrowRight/></a></div>
    </section>

    <section className="section industry-section" id="industry-demo"><SectionHead eyebrow="DESIGNED FOR YOUR BUSINESS" title="What Could Your Website Look Like?" copy="Choose your industry and see what we would prioritize."/><IndustryDemo/></section>

    <section className="different-section"><div><p className="eyebrow">ONE SIZE DOESN’T FIT ALL</p><h2>We Don’t Build the Same Website for Every Business.</h2></div><p>A restaurant needs reservations and menus. A contractor needs project photos and quote requests. A salon needs bookings. An automotive shop needs calls, directions and service information.<br/><br/><strong>Your website should be built around how your customers actually interact with your business.</strong></p></section>

    <section className="local-section"><div><p className="eyebrow">WEB DESIGN FOR LONDON BUSINESSES</p><h2>Local insight. Professional digital presence.</h2></div><div><p>London businesses and organizations need websites that work for real local customers: clear services, mobile-friendly contact options, trustworthy information and an easy path from search to inquiry.</p><p>I build around those needs, whether you run a restaurant, home service company, professional practice, shop or community organization in London, Ontario.</p><a className="button button-light" href="/contact?type=consultation">Get a Free Consultation <ArrowRight/></a></div></section>

    <section className="section services-section" id="services"><SectionHead eyebrow="SERVICES" title="Everything You Need to Build a Stronger Online Presence."/><div className="services-grid">{services.map(([title,copy,Icon])=><article key={title as string}><span><Icon/></span><h3>{title as string}</h3><p>{copy as string}</p><a href="/contact">Talk about this <ArrowRight/></a></article>)}</div></section>

    <section className="section pricing-section" id="pricing"><SectionHead eyebrow="STRAIGHTFORWARD PRICING" title="Professional Websites. Clear Starting Points." copy="Every project begins with a conversation to make sure the solution matches your goals."/><div className="pricing-grid">{packages.map(pkg=><article className={pkg.featured?'pricing-card featured':'pricing-card'} key={pkg.name}>{pkg.featured&&<div className="popular">MOST POPULAR</div>}<p className="package-name">{pkg.name}</p><p className="best-for">{pkg.best}</p><div className="price">{pkg.prefix&&<small>{pkg.prefix}</small>}<strong>{pkg.price}</strong><span>{pkg.suffix}</span></div><ul>{pkg.items.map(item=><li key={item}><Check/>{item}</li>)}</ul><a className={pkg.featured?'button':'button button-dark'} href={`/contact?package=${pkg.name.toLowerCase()}`} onClick={()=>track('package_selected',{package:pkg.name})}>{pkg.cta}<ArrowRight/></a></article>)}</div><p className="pricing-note">Domain, hosting and paid third-party services are separate unless specified. Final e-commerce pricing depends on products, integrations and required functionality.</p>
      <div className="addons"><div><p className="eyebrow">OPTIONAL ENHANCEMENTS</p><h3>Add What Your Business Needs.</h3><p>No hidden charges. These are optional ways to extend your project.</p></div><dl><div><dt>Additional page</dt><dd>From $150</dd></div><div><dt>Additional language</dt><dd>From $350</dd></div><div><dt>Advanced booking</dt><dd>From $250</dd></div><div><dt>Advanced forms</dt><dd>From $150</dd></div><div><dt>Logo & basic brand</dt><dd>From $350</dd></div><div><dt>Google Business support</dt><dd>From $200</dd></div><div><dt>Copywriting / SEO / automation / AI</dt><dd>Custom quote</dd></div></dl></div>
    </section>

    <section className="section care-section" id="care"><SectionHead eyebrow="WEBSITE CARE" title="We’ll Keep Your Website Running Smoothly." copy="Clear monthly support, without promising unlimited development."/><div className="care-grid"><article><div><p>WEBSITE CARE</p><h3>$79 <span>CAD / month</span></h3></div><ul>{['Hosting where technically applicable','Routine backups','Security & uptime monitoring','Platform updates where applicable','Up to 30 minutes of minor content updates','Basic support & monthly health check'].map(x=><li key={x}><Check/>{x}</li>)}</ul><a className="button button-dark" href="/contact?plan=care">Add Website Care <ArrowRight/></a></article><article className="care-plus"><div><p>CARE PLUS</p><h3>$149 <span>CAD / month</span></h3></div><ul>{['Everything in Website Care','Up to 90 minutes of content updates','Priority support','Analytics & performance review','Monthly recommendations','Landing page adjustments','Conversion improvement suggestions'].map(x=><li key={x}><Check/>{x}</li>)}</ul><a className="button" href="/contact?plan=care-plus">Choose Care Plus <ArrowRight/></a></article></div><div className="domain-box"><Globe2/><div><h3>What About My Domain and Hosting?</h3><p>Your domain is your website address, such as yourbusiness.ca. Hosting is where your website lives online. Northrise Web Studio can help you select, configure and connect both. Domains and third-party subscriptions may involve separate annual or monthly fees. You’ll understand those costs before the project starts.</p></div><strong>No hidden fees.</strong></div></section>

    <section className="process-section" id="process"><SectionHead light eyebrow="OUR PROCESS" title="From Idea to Launch Without the Headache."/><div className="process-list">{process.map(([num,title,copy])=><article key={num}><span>{num}</span><div><h3>{title}</h3><p>{copy}</p></div></article>)}</div></section>

    <section className="section why-section"><SectionHead eyebrow="WHY NORTHRISE" title="More Than a Website. A Better Digital First Impression."/><div className="why-grid">{[['Business First','We start with your goals, not with a template.'],['Designed for Your Customers','Every important page and button has a purpose.'],['Mobile Ready','Your website should look professional on every screen.'],['Clear Communication','We keep the process understandable and transparent.'],['Modern Technology','Your site is built using modern tools and best practices.'],['Continued Support','We can keep supporting your website after launch.']].map(([t,c],i)=><article key={t}><span>0{i+1}</span><h3>{t}</h3><p>{c}</p></article>)}</div></section>

    <section className="journey-section"><SectionHead light eyebrow="THE CUSTOMER JOURNEY" title="Your Website Is Part of Your Sales Process."/><div className="journey-flow">{['Google Search','Visits Your Website','Understands Your Services','Sees Your Work & Reviews','Trusts Your Business','Calls, Books or Requests a Quote','Becomes a Lead'].map((x,i)=><div key={x}><span>{i+1}</span><p>{x}</p>{i<6&&<ArrowRight/>}</div>)}</div><blockquote>“Your website isn’t just an online brochure. It’s part of your sales process.”</blockquote></section>

    <section className="section mobile-section"><SectionHead eyebrow="RESPONSIVE BY DESIGN" title="Your Customers Are on Their Phones." copy="Every Northrise Web Studio website is designed to provide a strong experience across screen sizes."/><DeviceShowcase/></section>

    <section className="section feature-section"><SectionHead eyebrow="FUNCTION WITH PURPOSE" title="Built to Help Customers Take Action." copy="Select a feature to see how it can fit into a professional website experience."/><FeatureShowcase/></section>

    <section className="section comparison-section"><SectionHead eyebrow="OWN YOUR ONLINE PRESENCE" title="Choose the Online Presence Your Business Deserves."/><div className="comparison-scroll"><table><thead><tr><th>Capability</th><th>Social Media Only</th><th>DIY Website</th><th className="highlight-col">Northrise</th></tr></thead><tbody>{[['Professional brand control','Partial','Partial','Yes'],['Custom design','No','Limited','Yes'],['Mobile optimization','Platform-controlled','Varies','Yes'],['Custom domain','No','Usually','Yes'],['Lead generation','Limited','Basic','Strategic'],['Contact forms','Limited','Basic','Custom'],['Online booking','Via link','Varies','Integrated'],['Google visibility foundation','Limited','DIY','Included'],['Analytics','Platform only','Varies','Configured'],['Custom functionality','No','Limited','Available'],['Professional support','Platform help','Limited','Available'],['Scalability','Platform limits','Template limits','Built to grow']].map(row=><tr key={row[0]}>{row.map((cell,i)=><td key={`${row[0]}-${i}`} className={i===3?'highlight-col':''}>{i>0&&(cell==='Yes'||cell==='Included'||cell==='Configured'||cell==='Available'||cell==='Built to grow'||cell==='Strategic'||cell==='Custom'||cell==='Integrated')&&<CheckCircle2/>}{cell}</td>)}</tr>)}</tbody></table></div><p className="comparison-note">Social media and a professional website work best together.</p></section>

    <section className="planner-section"><div className="planner-intro"><p className="eyebrow">FIND YOUR STARTING POINT</p><h2>Let’s Find the Right Website for Your Business.</h2><p>Answer a few quick questions. We’ll suggest a practical package—not pretend a short quiz is a final quote.</p><div className="planner-benefits"><span><Check/>Takes about 2 minutes</span><span><Check/>No technical knowledge needed</span><span><Check/>Clear package suggestion</span></div></div><WebsitePlanner/></section>

    <section className="review-section" id="review"><div className="review-copy"><p className="eyebrow">FREE WEBSITE REVIEW</p><h2>Already Have a Website?</h2><h3>Let’s see where it could be stronger.</h3><p>This is not a fake automated score. Northrise Web Studio will review your website’s design, mobile experience, navigation, calls to action, trust signals, basic SEO, speed, content clarity and conversion opportunities.</p><div className="review-points">{['Design','Mobile','Navigation','Trust','Basic SEO','Speed'].map(x=><span key={x}><Check/>{x}</span>)}</div></div><ReviewForm/></section>

    <section className="section about-section" id="about"><div className="about-portrait professional-profile" aria-label="Salah, web designer and developer in London, Ontario"><span>SB</span><div><small>BASED IN</small><strong>London, Ontario, Canada</strong></div><div><small>FOCUS</small><strong>Web design · Development · Digital solutions</strong></div><div><small>STYLE</small><strong>Professional, responsive, business-focused websites</strong></div></div><div><p className="eyebrow">DESIGNER & DEVELOPER</p><h2>Meet Salah</h2><h3>Web Designer & Digital Solutions Creator based in London, Ontario, Canada.</h3><p>I help businesses, entrepreneurs and community organizations build modern, responsive and professional websites designed to improve their online presence and generate new opportunities.</p><p>My approach brings together design, development, customer experience and practical business thinking. Every project starts with the people the website needs to serve and the action they should be able to take.</p><blockquote>A strong website should represent your organization professionally, make information easy to find and give every visitor a clear next step.</blockquote><a className="button button-dark" href="/contact">Discuss Your Project <ArrowRight/></a></div></section>

    <section className="section social-section" id="social"><SectionHead eyebrow="PROFESSIONAL PRESENCE" title="Connect With Northrise Web Studio." copy="The website and social presence now use the same London, Ontario positioning and professional brand direction."/><div className="social-grid">{socialLinks.map(({label,href,Icon,status})=>href ? <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={`Open ${label}`}><Icon/><strong>{label}</strong><span>{status}</span><ArrowRight/></a> : <div className="social-card-muted" key={label}><Icon/><strong>{label}</strong><span>{status}</span></div>)}</div></section>

    <section className="section stories-section"><SectionHead eyebrow="TRUSTED PROCESS" title="Clear Work. Honest Proof." copy="Northrise Web Studio does not publish fictional client reviews or invented business results. Verified client stories can be added later when they are approved for public use."/><div className="story-grid">{[['No fake testimonials','Only approved client proof belongs here.'],['Demo work is labeled','Portfolio concepts are clearly marked as fictional demos.'],['Real expectations','Pricing, domain costs and third-party services are explained before work starts.']].map(([title,copy])=><article key={title}><Quote/><h3>{title}</h3><p>{copy}</p></article>)}</div></section>

    <section className="section faq-section" id="faq"><SectionHead eyebrow="QUESTIONS, ANSWERED" title="A Clear Process Starts With Clear Answers."/><Accordion className="faq-list" defaultValue={['q0']}>{faqs.map(([q,a],i)=><AccordionItem value={`q${i}`} key={q}><AccordionTrigger>{q}</AccordionTrigger><AccordionContent><p>{a}</p></AccordionContent></AccordionItem>)}</Accordion></section>

    <section className="final-cta"><div><p className="eyebrow">LONDON BUSINESSES DESERVE GREAT WEBSITES.</p><h2>Ready for a Website That Represents Your Business Properly?</h2><p>Tell me about your business or organization and let’s build an online presence that helps people find, understand and choose you.</p><div><a className="button" href="/contact">Request a Website <ArrowRight/></a><a className="button button-light-ghost" href="/contact?type=consultation">Get a Free Consultation</a></div><span>Based in London, Ontario · Projects starting at $895 CAD.</span></div><a className="demo-callout" href="/demo"><small>EXPLORE THE POSSIBILITIES</small><strong>View Demo Websites</strong><ArrowRight/></a></section>
    <SiteFooter />
    <a className="mobile-sticky-cta" href="/contact">Get a Website <ArrowRight/></a>
  </main>;
}
