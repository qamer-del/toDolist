import type { Metadata } from 'next';
import { Readex_Pro, Outfit } from 'next/font/google';
import { ThemeProvider } from '@/providers/theme-provider';
import { LanguageProvider } from '@/providers/language-provider';
import './globals.css';

const readexPro = Readex_Pro({
  variable: '--font-readex-pro',
  subsets: ['arabic', 'latin'],
});

const outfit = Outfit({
  variable: '--font-outfit',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'TaskFlow — Modern To-Do List',
  description: 'Multilingual To-Do List App (Arabic, English, French)',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${readexPro.variable} ${outfit.variable} font-sans antialiased bg-background text-foreground transition-colors duration-300`}
      >
        <LanguageProvider>
          <ThemeProvider>{children}</ThemeProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
