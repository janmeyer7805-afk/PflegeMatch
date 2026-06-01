'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { Home } from '@/lib/types';

function Stars({ rating }: { rating: number | null }) {
  const r = Math.round(rating ?? 0);
  const stars = '★★★★★☆☆☆☆☆'.slice(5 - r, 10 - r);
  return <span className="text-yellow-500">{stars}</span>;
}

function HouseIcon() {
  return (
    <svg
      className="w-16 h-16 text-gray-400"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 10.5L12 3l9 7.5" />
      <path d="M5 9.5V21h14V9.5" />
      <path d="M9 21v-6h6v6" />
    </svg>
  );
}

function AvailabilityTile({ availability }: { availability: Home['availability'] }) {
  const config =
    availability === 'available'
      ? { label: 'Platz frei', bg: 'bg-badge-available-bg', fg: 'text-badge-available-fg' }
      : availability === 'waitlist'
      ? { label: 'Warteliste', bg: 'bg-badge-waitlist-bg', fg: 'text-badge-waitlist-fg' }
      : { label: 'Belegt', bg: 'bg-badge-full-bg', fg: 'text-badge-full-fg' };

  return (
    <div className={`rounded-xl p-5 ${config.bg}`}>
      <div className="text-sm text-gray-600 mb-1">Verfügbarkeit</div>
      <div className={`text-lg font-bold ${config.fg}`}>{config.label}</div>
    </div>
  );
}

export default function HeimDetail() {
  const params = useParams<{ id: string }>();
  const id = params?.id;
  const [home, setHome] = useState<Home | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    let mounted = true;
    (async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from('homes')
        .select('*')
        .eq('id', id)
        .single();
      if (!mounted) return;
      if (error) setError(error.message);
      else setHome(data as Home);
      setLoading(false);
    })();
    return () => {
      mounted = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-gray-600">
        Heim wird geladen…
      </div>
    );
  }

  if (error || !home) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-red-50 text-red-700 p-4 rounded-lg">
          Heim nicht gefunden{error ? `: ${error}` : ''}.
        </div>
        <Link href="/suche" className="text-primary mt-4 inline-block">
          ← Zurück zur Suche
        </Link>
      </div>
    );
  }

  const fmt = (n: number) => n.toLocaleString('de-DE');

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="aspect-[16/9] bg-gray-100 rounded-2xl mb-6 flex items-center justify-center overflow-hidden">
        {home.image_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={home.image_url}
            alt={home.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <HouseIcon />
        )}
      </div>

      <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
        {home.name}
      </h1>
      <p className="text-base text-gray-700 mb-3">
        {home.address}, {home.zip} {home.city}
      </p>
      <div className="flex items-center gap-2 text-base text-gray-700 mb-8">
        <Stars rating={home.rating} />
        <span>
          {home.rating?.toFixed(1) ?? '–'} ({home.review_count} Bewertungen)
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <AvailabilityTile availability={home.availability} />
        <div className="rounded-xl p-5 bg-gray-50">
          <div className="text-sm text-gray-600 mb-1">Preis</div>
          <div className="text-lg font-bold text-gray-900">
            Ab {fmt(home.price_min)} €
          </div>
          <div className="text-sm text-gray-600">/ Monat</div>
        </div>
        <div className="rounded-xl p-5 bg-gray-50">
          <div className="text-sm text-gray-600 mb-1">Plätze</div>
          <div className="text-lg font-bold text-gray-900">45 Plätze</div>
        </div>
      </div>

      {home.description && (
        <section className="mb-8">
          <h2 className="text-xl font-bold mb-2">Über dieses Heim</h2>
          <p className="text-base text-gray-700 leading-relaxed">
            {home.description}
          </p>
        </section>
      )}

      {home.features && home.features.length > 0 && (
        <section className="mb-8">
          <h2 className="text-xl font-bold mb-3">Ausstattung</h2>
          <div className="flex flex-wrap gap-2">
            {home.features.map((f) => (
              <span
                key={f}
                className="inline-block px-3 py-1.5 rounded-full bg-gray-100 text-gray-800 text-sm"
              >
                {f}
              </span>
            ))}
          </div>
        </section>
      )}

      <section className="mb-10">
        <h2 className="text-xl font-bold mb-3">Pflegegrade</h2>
        <div className="flex flex-wrap gap-2">
          {home.care_levels.map((lvl) => (
            <span
              key={lvl}
              className="inline-block px-3 py-1.5 rounded-full bg-blue-50 text-primary text-sm font-medium"
            >
              Grad {lvl}
            </span>
          ))}
        </div>
      </section>

      <div className="border-t border-gray-200 pt-8">
        <Link
          href={`/anfrage/${home.id}`}
          className="block w-full text-center min-h-[52px] px-6 py-4 bg-primary text-primary-fg rounded-lg text-lg font-semibold hover:bg-primary-hover transition"
        >
          Kostenlosen Beratungsruf anfragen
        </Link>
        <p className="text-sm text-gray-500 text-center mt-3">
          Wir melden uns innerhalb von 2 Stunden · Kostenlos für Familien
        </p>
      </div>
    </div>
  );
}
