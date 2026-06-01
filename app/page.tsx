import Link from 'next/link';
import SearchForm from '@/components/SearchForm';

function Check() {
  return (
    <svg
      className="w-5 h-5 text-green-600 flex-shrink-0"
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M16.704 5.29a1 1 0 010 1.42l-7.5 7.5a1 1 0 01-1.42 0l-3.5-3.5a1 1 0 011.42-1.42L8.5 12.08l6.79-6.79a1 1 0 011.42 0z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export default function HomePage() {
  return (
    <div className="bg-gradient-to-b from-blue-50 to-white">
      <section className="max-w-6xl mx-auto px-4 py-10 md:py-16">
        <div className="text-center mb-8 md:mb-12">
          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
            Pflegeheim finden – schnell und einfach
          </h1>
          <p className="text-base md:text-lg text-gray-700 max-w-2xl mx-auto">
            Über 11.000 Pflegeheime in Deutschland vergleichen. Kostenlos,
            neutral, ohne Registrierung.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <SearchForm />

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 text-gray-700">
            <div className="flex items-center gap-2 justify-center sm:justify-start">
              <Check />
              <span>Kostenlos für Familien</span>
            </div>
            <div className="flex items-center gap-2 justify-center sm:justify-start">
              <Check />
              <span>Keine Registrierung</span>
            </div>
            <div className="flex items-center gap-2 justify-center sm:justify-start">
              <Check />
              <span>Neutral & unabhängig</span>
            </div>
          </div>

          <div className="mt-6 text-center">
            <Link
              href="/pflegegrad-erklaerung"
              className="text-sm text-primary hover:underline"
            >
              Was ist der Pflegegrad?
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
