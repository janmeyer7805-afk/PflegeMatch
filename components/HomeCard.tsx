import Link from 'next/link';
import { Home } from '@/lib/types';

function AvailabilityBadge({ availability }: { availability: Home['availability'] }) {
  if (availability === 'available') {
    return (
      <span className="inline-block px-2.5 py-1 rounded-md text-sm font-medium bg-badge-available-bg text-badge-available-fg">
        Platz frei
      </span>
    );
  }
  if (availability === 'waitlist') {
    return (
      <span className="inline-block px-2.5 py-1 rounded-md text-sm font-medium bg-badge-waitlist-bg text-badge-waitlist-fg">
        Warteliste
      </span>
    );
  }
  return (
    <span className="inline-block px-2.5 py-1 rounded-md text-sm font-medium bg-badge-full-bg text-badge-full-fg">
      Belegt
    </span>
  );
}

function Stars({ rating, reviewCount }: { rating: number | null; reviewCount: number }) {
  const r = Math.round(rating ?? 0);
  const stars = '★★★★★☆☆☆☆☆'.slice(5 - r, 10 - r);
  return (
    <div className="text-sm text-gray-700">
      <span className="text-yellow-500">{stars}</span>{' '}
      <span className="text-gray-600">
        {rating?.toFixed(1) ?? '–'} ({reviewCount} Bewertungen)
      </span>
    </div>
  );
}

function formatPrice(min: number, max: number) {
  const fmt = (n: number) => n.toLocaleString('de-DE');
  return `${fmt(min)} – ${fmt(max)} €/Monat`;
}

export default function HomeCard({ home }: { home: Home }) {
  const features = home.features ?? [];
  const shownFeatures = features.slice(0, 4);
  const hiddenCount = features.length - shownFeatures.length;

  return (
    <article className="bg-white border border-gray-200 rounded-2xl p-5 md:p-6 shadow-sm hover:shadow-md transition">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
        <div>
          <h3 className="text-lg md:text-xl font-bold text-gray-900">{home.name}</h3>
          <p className="text-sm text-gray-600 mt-1">
            {home.city}
            {home.distance_km != null && (
              <>
                {' · '}
                {home.distance_km.toLocaleString('de-DE', {
                  minimumFractionDigits: 1,
                  maximumFractionDigits: 1,
                })}{' '}
                km
              </>
            )}
          </p>
        </div>
        <AvailabilityBadge availability={home.availability} />
      </div>

      <div className="mb-3">
        <Stars rating={home.rating} reviewCount={home.review_count} />
      </div>

      <p className="text-base font-semibold text-gray-900 mb-3">
        {formatPrice(home.price_min, home.price_max)}
      </p>

      <div className="flex flex-wrap gap-2 mb-3">
        {home.care_levels.map((lvl) => (
          <span
            key={lvl}
            className="inline-block px-2.5 py-1 rounded-full bg-blue-50 text-primary text-sm"
          >
            Grad {lvl}
          </span>
        ))}
      </div>

      {shownFeatures.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-5">
          {shownFeatures.map((f) => (
            <span
              key={f}
              className="inline-block px-2.5 py-1 rounded-full bg-gray-100 text-gray-700 text-sm"
            >
              {f}
            </span>
          ))}
          {hiddenCount > 0 && (
            <span className="inline-block px-2.5 py-1 rounded-full bg-gray-100 text-gray-700 text-sm">
              +{hiddenCount} weitere
            </span>
          )}
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-3">
        <Link
          href={`/anfrage/${home.id}`}
          className="flex-1 inline-flex items-center justify-center min-h-[44px] px-4 py-2 bg-primary text-primary-fg rounded-lg font-semibold hover:bg-primary-hover transition"
        >
          Beratung anfragen
        </Link>
        <Link
          href={`/heim/${home.id}`}
          className="flex-1 inline-flex items-center justify-center min-h-[44px] px-4 py-2 bg-gray-100 text-gray-800 rounded-lg font-semibold hover:bg-gray-200 transition"
        >
          Details
        </Link>
      </div>
    </article>
  );
}
