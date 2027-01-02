import Script from 'next/script';
import './globals.css';

export const metadata = {
  title: 'JAYELLE COLLECTIONS — Architectural Fashion, Footwear, Sets, One-Pieces, Headwear, Hair & Carry',
};

// Public client config for Supabase order inserts; the anon key is safe to expose (RLS insert-only)
const SUPABASE_PUBLIC_CONFIG = JSON.stringify({
  supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL,
  supabaseAnonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
});

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" type="image/jpeg" href="/JAYELLE.JPEG" />
        <link rel="apple-touch-icon" href="/JAYELLE.JPEG" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-canvas text-obsidian font-sans antialiased selection:bg-accent selection:text-obsidian">
        <Script src="https://unpkg.com/lucide@latest" strategy="beforeInteractive" />
        <Script
          id="app-config"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: `window.__APP_CONFIG=${SUPABASE_PUBLIC_CONFIG};` }}
        />
        {children}
        <Script src="/app.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
