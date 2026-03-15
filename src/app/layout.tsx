import type { Metadata } from 'next';
import { Inter, Syncopate, Michroma } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const syncopate = Syncopate({ weight: ['400', '700'], subsets: ['latin'], variable: '--font-syncopate' });
const michroma = Michroma({ weight: '400', subsets: ['latin'], variable: '--font-michroma' });

export const metadata: Metadata = {
  title: 'Logitech G502 LIGHTSPEED',
  description: 'Experience The Ultimate Precision And Comfort',
};

import Navbar from '@/components/Navbar';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${syncopate.variable} ${michroma.variable} font-sans antialiased bg-[#050505] text-white overflow-x-hidden`}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
