import { HomePage } from '@/components/home-page';

const organization = {
  '@context':'https://schema.org',
  '@type':['Organization','LocalBusiness'],
  name:'Northrise Web Studio',
  founder:{'@type':'Person',name:'Salah'},
  description:'Professional web design and digital solutions for growing businesses.',
  areaServed:['London, Ontario','Ontario','Canada'],
  address:{'@type':'PostalAddress',addressLocality:'London',addressRegion:'ON',addressCountry:'CA'},
  priceRange:'$895 CAD and up',
  url:'https://northrisewebstudio.ca',
};

const websiteServices = {
  '@context':'https://schema.org',
  '@type':'Service',
  serviceType:'Web Design and Website Development',
  provider:{'@type':'Organization',name:'Northrise Web Studio'},
  areaServed:{'@type':'Country',name:'Canada'},
  offers:{'@type':'AggregateOffer',priceCurrency:'CAD',lowPrice:'895'},
};

export default function Home() {
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(organization)}}/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(websiteServices)}}/><HomePage/></>;
}
