'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

function DankeInner() {
  const params = useSearchParams();
  const heim = params.get('heim') || 'das gewählte Heim';

  return (
    <div className="max-w-xl mx-auto px-4 py-12 text-center">
      <div className="mx-auto mb-6 w-20 h-20 rounded-full bg-green-100 flex items-center justify-center">
        <svg
          className="w-12 h-12 text-green-600"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M8 12l3 3 5-6" />
        </svg>
      </div>

      <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
        Wir melden uns heute noch bei Ihnen.
      </h1>
      <p className="text-base text-gray-700 mb-8">
        Ihre Anfrage für <span className="font-medium">{heim}</span> ist
        eingegangen. Unser Berater ruft Sie so schnell wie möglich zurück.
      </p>

      <hr className="border-gray-200 my-8" />

      <p className="text-sm text-gray-600 mb-4">
        Möchten Sie weitere Heime als Backup ansehen?
      </p>
      <Link
        href="/suche"
        className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 bg-primary text-primary-fg rounded-lg font-semibold hover:bg-primary-hover transition"
      >
        Weitere Heime ansehen
      </Link>
    </div>
  );
}

export default function DankePage() {
  return (
    <Suspense fallback={<div className="max-w-xl mx-auto px-4 py-12">Lädt…</div>}>
      <DankeInner />
    </Suspense>
  );
}
