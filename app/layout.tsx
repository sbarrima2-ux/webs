import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://northrisewebstudio.ca'),
  title: {
    default: 'Northrise Web Studio | Web Design London, Ontario',
    template: '%s | Northrise Web Studio',
  },
  description: 'Web designer and developer in London, Ontario creating modern, responsive websites for local businesses and community organizations.',
  alternates: { canonical: '/', languages: { 'en-CA':'/', 'fr-CA':'/fr' } },
  openGraph: {
    title: 'Websites Built to Get You Found, Trusted and Chosen.',
    description: 'Professional web design for growing businesses in London, Ontario and across Canada.',
    url: '/', siteName: 'Northrise Web Studio', locale: 'en_CA', type: 'website', images: [{url:'/og.png',width:1200,height:630,alt:'Northrise Web Studio — Websites Built to Get You Found, Trusted and Chosen.'}],
  },
  twitter: { card:'summary_large_image', title:'Websites Built to Get You Found, Trusted and Chosen.', description:'Professional web design for growing businesses in London, Ontario and across Canada.', images:['/og.png'] },
  icons: { icon:'/favicon.svg' },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
