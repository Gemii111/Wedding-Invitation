import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'From Hello To Forever | Wedding Invitation',
  description: 'Join us as we celebrate our love story - From Hello To Forever',
  keywords: 'wedding, invitation, celebration, love story',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
