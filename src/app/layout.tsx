import type { Metadata } from 'next';
import { Space_Grotesk, Inter } from 'next/font/google';
import '@/styles/globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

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
  metadataBase: new URL('https://bsmdev.in'),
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
    url: 'https://bsmdev.in',
    siteName: 'Bhabani Shankar Meher — The Precise Architect',
    title: 'Bhabani Shankar Meher | Senior Full-Stack Engineer',
    description:
      'Senior Full-Stack Engineer specializing in high-performance systems, microservices architecture, and precision engineering.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Bhabani Shankar Meher' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bhabani Shankar Meher | Senior Full-Stack Engineer',
    description:
      'Senior Full-Stack Engineer specializing in high-performance systems and precision engineering.',
    images: ['/og-image.png'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body>
        <Navbar />
        <main style={{ paddingTop: 'var(--navbar-height)' }}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
