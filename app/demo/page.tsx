import type { Metadata } from 'next';
import { DemoPage } from '@/components/demo-page';

export const metadata: Metadata = { title:'Demo Websites', description:'Explore fictional restaurant, construction, professional services, nonprofit, retail and barbershop website demos by a London, Ontario web designer.', alternates:{canonical:'/demo'} };
export default function Page(){return <DemoPage/>;}
