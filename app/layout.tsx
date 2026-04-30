import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Summon — Build full-stack apps with AI',
  description: 'Summon lets you build production-ready full-stack applications powered by AI. Design, develop, and deploy — all in one place.',
  keywords: ['AI', 'full-stack', 'app builder', 'Next.js', 'Supabase', 'development'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-brand-dark text-white antialiased">
        {children}
      </body>
    </html>
  );
}
