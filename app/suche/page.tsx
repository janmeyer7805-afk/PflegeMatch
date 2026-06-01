'use client';

import { Suspense, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { Home } from '@/lib/types';
import HomeCard from '@/components/HomeCard';

type ChipKey = 'alle' | 'verfuegbar' | 'demenz' | 'bis3000' | 'einzel';

const CHIPS: { key: ChipKey; label: string }[] = [
  { key: 'alle', label: 'Alle' },
  { key: 'verfuegbar', label: 'Platz verfügbar' },
  { key: 'demenz', label: 'Demenzbetreuung' },
  { key: 'bis3000', label: 'Bis 3.000 €' },
  { key: 'einzel', label: 'Einzelzimmer' },
];

function hasFeatureLike(features: string[] | null, needle: string): boolean {
  if (!features) return false;
  const n = needle.toLowerCase();
  return features.some((f) => f.toLowerCase().includes(n));
}

function SucheInner() {
  const params = useSearchParams();
  const ort = params.get('ort') ?? '';
  const pg = Number(params.get('pg') ?? '0');
  const budget = Number(params.get('budget') ?? '0');

  const [homes, setHomes] = useState<Home[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeChips, setActiveChips] = useState<Set<ChipKey>>(new Set(['alle']));

  useEffect(() => {
    let mounted = true;
    (async () => {
      setLoading(true);
      const { data, error } = await supabase.from('homes').select('*');
      if (!mounted) return;
      if (error) {
        setError(error.message);
      } else {
        setHomes((data ?? []) as Home[]);
      }
      setLoading(false);
    })();
    return () => {
      mounted = false;
    };
  }, []);

  function toggleChip(key: ChipKey) {
    setActiveChips((prev) => {
      const next = new Set(prev);
      if (key === 'alle') {
        return new Set<ChipKey>(['alle']);
      }
      next.delete('alle');
      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
      }
      if (next.size === 0) next.add('alle');
      return next;
    });
  }

  const filtered = useMemo(() => {
    let list = [...homes];

    if (budget > 0) {
      list = list.filter((h) => h.price_min <= budget);
    }
    if (pg > 0) {
      list = list.filter((h) => h.care_levels.includes(pg));
    }

    if (!activeChips.has('alle')) {
      if (activeChips.has('verfuegbar')) {
        list = list.filter((h) => h.availability === 'available');
      }
      if (activeChips.has('demenz')) {
        list = list.filter((h) => hasFeatureLike(h.features, 'demenz'));
      }
      if (activeChips.has('bis3000')) {
        list = list.filter((h) => h.price_min <= 3000);
      }
      if (activeChips.has('einzel')) {
        list = list.filter((h) => hasFeatureLike(h.features, 'einzelzimmer'));
      }
    }

    list.sort((a, b) => (a.distance_km ?? 9999) - (b.distance_km ?? 9999));
    return list;
  }, [homes, budget, pg, activeChips]);

  const displayOrt = ort || 'Ihrer Region';

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <header className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
          {loading
            ? 'Pflegeheime werden geladen…'
            : `${filtered.length} Pflegeheime in ${displayOrt} & Umgebung`}
        </h1>
      </header>

      <div className="flex flex-wrap gap-2 mb-8">
        {CHIPS.map((c) => {
          const active = activeChips.has(c.key);
          return (
            <button
              key={c.key}
              type="button"
              onClick={() => toggleChip(c.key)}
              className={`min-h-[40px] px-4 py-2 rounded-full text-sm border transition ${
                active
                  ? 'bg-primary text-primary-fg border-primary'
                  : 'bg-white text-gray-700 border-gray-300 hover:border-primary'
              }`}
            >
              {c.label}
            </button>
          );
        })}
      </div>

      {error && (
        <div className="bg-red-50 text-red-700 p-4 rounded-lg mb-6">
          Fehler beim Laden: {error}
        </div>
      )}

      {!loading && !error && filtered.length === 0 && (
        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-8 text-center text-gray-700">
          Keine Heime gefunden, die zu Ihren Kriterien passen. Probieren Sie es
          mit einem höheren Budget oder weniger Filtern.
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {filtered.map((h) => (
          <HomeCard key={h.id} home={h} />
        ))}
      </div>
    </div>
  );
}

export default function SuchePage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-6xl mx-auto px-4 py-8 text-gray-600">Lädt…</div>
      }
    >
      <SucheInner />
    </Suspense>
  );
}
