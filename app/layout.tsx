import type { Metadata } from 'next';
import { Exo_2 } from 'next/font/google';
import './globals.css';

const exo = Exo_2({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-exo',
});

export const metadata: Metadata = {
  title: 'PsyPC — киберспортивный клуб',
  description: 'Игровые ПК, VR и PS5, команды и турниры. 3 часа игры в подарок на открытие клуба PsyPC.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={exo.variable}>
      <body>{children}</body>
    </html>
  );
}
