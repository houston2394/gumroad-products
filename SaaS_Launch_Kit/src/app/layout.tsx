import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SaaS Launch Kit',
  description: 'Ship your SaaS in days, not months.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased bg-zinc-50 text-zinc-900">
        {children}
      </body>
    </html>
  );
}
