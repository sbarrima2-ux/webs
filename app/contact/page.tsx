import type { Metadata } from 'next';
import { ContactPage } from '@/components/contact-page';

export const metadata: Metadata = { title:'Start a Website Project', description:'Tell Northrise Web Studio about your business, website goals, budget and desired launch date.', alternates:{canonical:'/contact'} };
export default function Page(){ return <ContactPage/>; }
