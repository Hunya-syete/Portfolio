import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Portfolio | Resume Website',
  description: 'A full-stack portfolio with Next.js, Tailwind, Laravel API integration, Firebase, and Vercel deployment.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
