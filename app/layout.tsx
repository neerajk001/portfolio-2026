import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Neeraj Kushwaha - Full Stack Developer',
  description: 'Full Stack Developer who loves design too',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
