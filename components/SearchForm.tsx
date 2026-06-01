'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

const CARE_LEVELS: { value: number; label: string }[] = [
  { value: 0, label: 'Noch unklar' },
  { value: 1, label: 'Grad 1' },
  { value: 2, label: 'Grad 2' },
  { value: 3, label: 'Grad 3' },
  { value: 4, label: 'Grad 4' },
  { value: 5, label: 'Grad 5' },
];

export default function SearchForm() {
  const router = useRouter();
  const [ort, setOrt] = useState('');
  const [pg, setPg] = useState(0);
  const [budget, setBudget] = useState('');

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (ort) params.set('ort', ort);
    params.set('pg', String(pg));
    if (budget) params.set('budget', budget);
    router.push(`/suche?${params.toString()}`);
  }

  return (
    <form
      onSubmit={submit}
      className="bg-white rounded-2xl shadow-lg p-6 md:p-8 space-y-6 border border-gray-100"
    >
      <div>
        <label htmlFor="ort" className="block text-base font-medium mb-2">
          Stadt oder Postleitzahl
        </label>
        <input
          id="ort"
          type="text"
          value={ort}
          onChange={(e) => setOrt(e.target.value)}
          placeholder="z. B. Mönchengladbach oder 41061"
          className="w-full min-h-[48px] px-4 py-3 border border-gray-300 rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
        />
      </div>

      <div>
        <label className="block text-base font-medium mb-2">Pflegegrad</label>
        <div className="flex flex-wrap gap-2">
          {CARE_LEVELS.map((cl) => {
            const active = pg === cl.value;
            return (
              <button
                key={cl.value}
                type="button"
                onClick={() => setPg(cl.value)}
                className={`min-h-[44px] px-4 py-2 rounded-lg border text-base transition ${
                  active
                    ? 'bg-primary text-primary-fg border-primary'
                    : 'bg-white text-gray-700 border-gray-300 hover:border-primary'
                }`}
              >
                {cl.label}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label htmlFor="budget" className="block text-base font-medium mb-2">
          Maximales Budget pro Monat (Eigenanteil)
        </label>
        <div className="relative">
          <input
            id="budget"
            type="number"
            inputMode="numeric"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            placeholder="z. B. 3000"
            className="w-full min-h-[48px] px-4 py-3 pr-10 border border-gray-300 rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
          />
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">
            €
          </span>
        </div>
      </div>

      <button
        type="submit"
        className="w-full min-h-[52px] bg-primary text-primary-fg rounded-lg text-base font-semibold hover:bg-primary-hover transition"
      >
        Pflegeheime anzeigen
      </button>
    </form>
  );
}
