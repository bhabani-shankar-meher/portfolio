import type { Metadata } from 'next';
import { Space_Grotesk, Inter } from 'next/font/google';
import '@/styles/globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PersonJsonLd from '@/components/PersonJsonLd';
import { SITE_URL } from '@/lib/config';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Bhabani Shankar Meher | Senior Full-Stack Engineer',
    template: '%s | Bhabani Shankar Meher',
  },
  description:
    'Senior Full-Stack Engineer specializing in high-performance systems, microservices architecture, and precision engineering. 5+ years of experience across fintech, retail, and enterprise domains.',
  keywords: ['Full-Stack Engineer', 'Next.js', 'React', 'Node.js', 'AWS', 'Software Architecture'],
  authors: [{ name: 'Bhabani Shankar Meher' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: 'Bhabani Shankar Meher — The Precise Architect',
    title: 'Bhabani Shankar Meher | Senior Full-Stack Engineer',
    description:
      'Senior Full-Stack Engineer specializing in high-performance systems, microservices architecture, and precision engineering.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bhabani Shankar Meher | Senior Full-Stack Engineer',
    description:
      'Senior Full-Stack Engineer specializing in high-performance systems and precision engineering.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body>
        <PersonJsonLd />
        <Navbar />
        <main style={{ paddingTop: 'var(--navbar-height)' }}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
