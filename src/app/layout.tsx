import type { Metadata } from "next";
import { Space_Grotesk, Inter, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-serif-accent",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Aswin C — Software Engineer | Python, AI/LLM & Full-Stack",
  description:
    "Portfolio of Aswin C, an entry-level software engineer from Kochi, Kerala building scalable REST APIs, RAG pipelines and LLM-integrated full-stack applications.",
  keywords: ["Aswin C", "Software Engineer", "Python", "FastAPI", "React", "AI", "LLM", "Portfolio"],
  authors: [{ name: "Aswin C" }],
  openGraph: {
    title: "Aswin C — Software Engineer",
    description: "Python, AI/LLM & Full-Stack developer from Kochi, Kerala.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
