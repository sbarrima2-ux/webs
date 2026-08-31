import type { Metadata } from 'next';
import { DemoPage } from '@/components/demo-page';

export const metadata: Metadata = { title:'Interactive Website Demo', description:'An interactive Northrise Web Studio sales presentation showing what a modern business website can do.', alternates:{canonical:'/demo'} };
export default function Page(){return <DemoPage/>;}
