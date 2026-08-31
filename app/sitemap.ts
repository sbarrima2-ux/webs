import type { MetadataRoute } from 'next';
export default function sitemap():MetadataRoute.Sitemap{const base='https://northrisewebstudio.ca';return['','/contact','/demo','/fr','/privacy','/terms','/accessibility'].map((path,index)=>({url:`${base}${path}`,lastModified:new Date('2026-08-31'),changeFrequency:index===0?'weekly':'monthly',priority:index===0?1:path==='/contact'?0.9:0.6}));}
