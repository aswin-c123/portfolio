import type { Metadata, Viewport } from 'next';
import { Outfit } from 'next/font/google';
import './globals.css';

const outfit = Outfit({
  variable: '--font-outfit',
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Aswin C, software engineer',
  description: 'Software engineer in Kochi, building RAG systems, AI agents and their evals.',
  keywords: ['Aswin C', 'Software Engineer', 'RAG', 'AI agents', 'LLM evals', 'Go', 'FastAPI', 'Next.js', 'Portfolio'],
  authors: [{ name: 'Aswin C' }],
  openGraph: {
    title: 'Aswin C, software engineer',
    description: 'RAG systems, AI agents and their evals. Kochi, India.',
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: '#1f4bd9',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={outfit.variable} suppressHydrationWarning>
      <head>
        {/* lets CSS hide motion start states only when scripting runs */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
