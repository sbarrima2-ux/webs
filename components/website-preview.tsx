import { ArrowRight, MapPin, Phone, Star } from 'lucide-react';

export type IndustryKey = 'restaurant' | 'contractor' | 'automotive' | 'cleaning' | 'realestate' | 'beauty' | 'retail' | 'consulting' | 'healthcare' | 'professional';

export const industries: Record<IndustryKey, {
  label: string; brand: string; eyebrow: string; headline: string; cta: string; pages: string[]; features: string[]; journey: string; theme: string; image: string;
}> = {
  restaurant: { label:'Restaurant', brand:'MAISON NORTH', eyebrow:'SEASONAL · LOCAL · OPEN LATE', headline:'A table worth gathering around.', cta:'Reserve a Table', pages:['Home','Menu','Gallery','Reservations','Visit'], features:['Mobile menu','Reservations','Hours & location','Food gallery'], journey:'Search → browse the menu → check the atmosphere → reserve', theme:'warm', image:'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80' },
  contractor: { label:'Contractor', brand:'NORTHLINE', eyebrow:'CRAFTED FOR ONTARIO', headline:'Built right. Built to last.', cta:'Request a Quote', pages:['Home','Services','Projects','About','Reviews','Contact'], features:['Before & after gallery','Service areas','Testimonials','Quote form'], journey:'Search → see services → review projects → request a quote', theme:'gold', image:'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80' },
  automotive: { label:'Automotive', brand:'APEX AUTO', eyebrow:'HONEST SERVICE · EXPERT CARE', headline:'Drive with confidence.', cta:'Book Service', pages:['Home','Services','About','Reviews','Contact'], features:['Click-to-call','Service list','Customer reviews','Google Maps'], journey:'Search → choose a service → read reviews → call or book', theme:'red', image:'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1200&q=80' },
  cleaning: { label:'Cleaning', brand:'CLEARSPACE', eyebrow:'A FRESHER SPACE STARTS HERE', headline:'Come home to clean.', cta:'Get My Estimate', pages:['Home','Services','Commercial','About','Contact'], features:['Instant estimate','Recurring plans','Trust signals','Service areas'], journey:'Search → compare services → build trust → request estimate', theme:'mint', image:'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1200&q=80' },
  realestate: { label:'Real Estate', brand:'FIELD & CITY', eyebrow:'LONDON · ONTARIO', headline:'Find the place that fits.', cta:'View Listings', pages:['Home','Listings','Buy','Sell','About','Contact'], features:['Property search','Lead forms','Neighbourhood pages','Viewing requests'], journey:'Search → explore listings → learn the area → book a viewing', theme:'sage', image:'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80' },
  beauty: { label:'Beauty', brand:'STUDIO MUSE', eyebrow:'HAIR · COLOUR · CARE', headline:'Your best look, made easy.', cta:'Book an Appointment', pages:['Home','Services','Gallery','Team','Booking'], features:['Online booking','Service pricing','Portfolio','Instagram'], journey:'Discover → view styles → choose a service → book', theme:'rose', image:'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80' },
  retail: { label:'Retail', brand:'COMMON GOODS', eyebrow:'USEFUL THINGS · WELL MADE', headline:'Objects for everyday life.', cta:'Shop the Collection', pages:['Home','Shop','Collections','About','Contact'], features:['Product catalogue','Payments','Pickup options','Email signup'], journey:'Discover → browse products → add to cart → purchase', theme:'orange', image:'https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=1200&q=80' },
  consulting: { label:'Consulting', brand:'NORTHSTAR', eyebrow:'STRATEGY FOR THE NEXT MOVE', headline:'Clarity for complex decisions.', cta:'Book a Consultation', pages:['Home','Expertise','Approach','Insights','Contact'], features:['Authority content','Consultation booking','Case studies','Lead capture'], journey:'Search → understand expertise → assess fit → book a call', theme:'violet', image:'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80' },
  healthcare: { label:'Healthcare', brand:'RIVERBEND', eyebrow:'CARE THAT LISTENS', headline:'Feel supported from day one.', cta:'Book an Appointment', pages:['Home','Services','Practitioners','Resources','Contact'], features:['Accessible content','Booking','Practitioner profiles','Directions'], journey:'Search → understand care → meet the team → request appointment', theme:'sky', image:'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80' },
  professional: { label:'Professional Services', brand:'BLAKE & CO.', eyebrow:'PRACTICAL ADVICE · CLEAR DIRECTION', headline:'Expert guidance, made clear.', cta:'Start a Conversation', pages:['Home','Services','Team','Resources','Contact'], features:['Service detail pages','Team profiles','Resources','Consultation form'], journey:'Search → verify expertise → explore services → make contact', theme:'slate', image:'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80' },
};

export function WebsitePreview({ industry, compact = false, device = 'desktop' }: { industry: IndustryKey; compact?: boolean; device?: 'desktop'|'tablet'|'mobile' }) {
  const item = industries[industry];
  return (
    <div className={`site-preview preview-${item.theme} preview-${device} ${compact ? 'preview-compact' : ''}`}>
      <div className="preview-browser-bar"><span /><span /><span /><small>{item.brand.toLowerCase().replaceAll(' ','')}.ca</small></div>
      <div className="preview-page" style={{ backgroundImage:`linear-gradient(100deg, rgba(7,15,30,.92) 0%, rgba(7,15,30,.38) 70%), url(${item.image})` }}>
        <div className="preview-nav"><strong>{item.brand}</strong><span>Services&nbsp;&nbsp; About&nbsp;&nbsp; Contact</span><b><Phone size={9}/> Call</b></div>
        <div className="preview-copy"><small>{item.eyebrow}</small><h3>{item.headline}</h3><span className="preview-cta">{item.cta} <ArrowRight size={11}/></span></div>
        <div className="preview-proof"><span><Star size={9} fill="currentColor"/> Built for trust</span><span><MapPin size={9}/> London, Ontario</span></div>
      </div>
    </div>
  );
}
