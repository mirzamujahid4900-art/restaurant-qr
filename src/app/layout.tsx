import './globals.css';
import type { ReactNode } from 'react';

export const metadata = { title: 'Smart Restaurant', description: 'QR ordering and restaurant management platform' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" dir="ltr">
      <body>{children}</body>
    </html>
  );
}
