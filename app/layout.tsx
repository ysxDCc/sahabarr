import type { Metadata } from 'next';
import { Cormorant_Garamond, Montserrat } from 'next/font/google';
import './globals.css';

const montserrat = Montserrat({ subsets: ['latin'], variable: '--font-montserrat' });
const cormorant = Cormorant_Garamond({ subsets: ['latin'], variable: '--font-cormorant', weight: ['500', '600', '700'] });

export const metadata: Metadata = {
  title: 'SAHA BAR | Zlaté Moravce',
  description: 'Prémiový cocktail bar, výberová káva, domáce limonády a hudobné večery v centre Zlatých Moraviec.',
  metadataBase: new URL('https://saha.bar'),
  openGraph: {
    title: 'SAHA BAR',
    description: 'Miesto, kde sa budete cítiť príjemne.',
    type: 'website',
    locale: 'sk_SK'
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="sk" className={`${montserrat.variable} ${cormorant.variable}`}>
      <body>{children}</body>
    </html>
  );
}
