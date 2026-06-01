import type { Metadata } from 'next';
import './globals.css';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'PflegeMatch – Pflegeheim finden',
  description:
    'Über 11.000 Pflegeheime in Deutschland vergleichen. Kostenlos, neutral, ohne Registrierung.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de">
      <body className="min-h-screen flex flex-col">
        <header className="border-b border-gray-200 bg-white">
          <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
            <Link href="/" className="text-xl font-bold text-primary">
              PflegeMatch
            </Link>
            <nav className="text-sm text-gray-600">
              <Link href="/pflegegrad-erklaerung" className="hover:text-primary">
                Pflegegrad-Infos
              </Link>
            </nav>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-gray-200 bg-gray-50 mt-12">
          <div className="max-w-6xl mx-auto px-4 py-6 text-sm text-gray-600">
            © {new Date().getFullYear()} PflegeMatch · Kostenlos für Familien ·
            Neutral & unabhängig
          </div>
        </footer>
      </body>
    </html>
  );
}
