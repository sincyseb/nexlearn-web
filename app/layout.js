import { SiteShell } from './components/layout/SiteShell';
import './globals.css';

export const metadata = {
  title: 'NexLearn — Master ERPNext & Build Your Future',
  description:
    'Professional ERPNext Functional Learning and ERPNext Development Programme. Learn industry-relevant skills, work on practical projects, and prepare for real-world career opportunities.',
  openGraph: {
    title: 'NexLearn — Master ERPNext & Build Your Future',
    description:
      'Learn industry-relevant skills, work on practical projects, and prepare yourself for real-world career opportunities.',
    type: 'website',
  },
  twitter: { card: 'summary_large_image' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-soft text-navy antialiased selection:bg-mint/30 selection:text-navy">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
