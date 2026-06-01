'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';

const CALLBACK_OPTIONS = [
  'Heute noch',
  'Morgen Vormittag',
  'Morgen Nachmittag',
  'Flexibel',
];

export default function AnfragePage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const id = params?.id;

  const [heimName, setHeimName] = useState<string>('');
  const [loadingHeim, setLoadingHeim] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [callback, setCallback] = useState(CALLBACK_OPTIONS[0]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!id) return;
    let mounted = true;
    (async () => {
      const { data } = await supabase
        .from('homes')
        .select('name')
        .eq('id', id)
        .single();
      if (!mounted) return;
      if (data) setHeimName(data.name);
      setLoadingHeim(false);
    })();
    return () => {
      mounted = false;
    };
  }, [id]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!name.trim() || !phone.trim()) {
      setError('Bitte Name und Telefonnummer ausfüllen.');
      return;
    }
    setSubmitting(true);
    const { error } = await supabase.from('leads').insert({
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim() || null,
      home_id: id,
      home_name: heimName || null,
      callback_time: callback,
      message: message.trim() || null,
      status: 'new',
    });
    if (error) {
      setSubmitting(false);
      setError(error.message);
      return;
    }
    const q = new URLSearchParams({ heim: heimName });
    router.push(`/danke?${q.toString()}`);
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <p className="text-sm text-gray-600 mb-1">Anfrage für:</p>
      <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
        {loadingHeim ? '…' : heimName || 'Heim'}
      </h1>

      <form onSubmit={submit} className="space-y-5 bg-white">
        <div>
          <label htmlFor="name" className="block text-base font-medium mb-2">
            Ihr Name
          </label>
          <input
            id="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full min-h-[48px] px-4 py-3 border border-gray-300 rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div>
          <label htmlFor="phone" className="block text-base font-medium mb-2">
            Telefonnummer
          </label>
          <input
            id="phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full min-h-[48px] px-4 py-3 border border-gray-300 rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-base font-medium mb-2">
            E-Mail (optional)
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full min-h-[48px] px-4 py-3 border border-gray-300 rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div>
          <label className="block text-base font-medium mb-2">
            Wann sollen wir zurückrufen?
          </label>
          <div className="flex flex-wrap gap-2">
            {CALLBACK_OPTIONS.map((opt) => {
              const active = callback === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setCallback(opt)}
                  className={`min-h-[44px] px-4 py-2 rounded-lg border text-base transition ${
                    active
                      ? 'bg-primary text-primary-fg border-primary'
                      : 'bg-white text-gray-700 border-gray-300 hover:border-primary'
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label htmlFor="message" className="block text-base font-medium mb-2">
            Kurze Beschreibung der Situation (optional)
          </label>
          <textarea
            id="message"
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {error && (
          <div className="bg-red-50 text-red-700 p-3 rounded-lg text-sm">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full min-h-[52px] bg-primary text-primary-fg rounded-lg text-base font-semibold hover:bg-primary-hover transition disabled:opacity-60"
        >
          {submitting ? 'Wird gesendet…' : 'Rückruf anfordern'}
        </button>

        <p className="text-sm text-gray-500">
          Ihre Daten werden nicht an Dritte weitergegeben. Dieser Service ist
          für Familien komplett kostenlos.
        </p>
      </form>
    </div>
  );
}
