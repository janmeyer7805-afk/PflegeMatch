# PflegeMatch

Pflegeheim-Matching Plattform – Next.js 14 (App Router), TypeScript, Tailwind CSS, Supabase.

## Setup

1. Dependencies installieren:
   ```bash
   npm install
   ```

2. `.env.local` aus `.env.local.example` erstellen und Supabase-Credentials eintragen:
   ```
   NEXT_PUBLIC_SUPABASE_URL=...
   NEXT_PUBLIC_SUPABASE_ANON_KEY=...
   ```

3. Supabase-Migration ausführen. SQL aus `supabase/migrations/0001_init.sql` im Supabase SQL Editor ausführen.

4. Dev-Server starten:
   ```bash
   npm run dev
   ```

Aufrufen unter http://localhost:3000

## Seiten

- `/` – Startseite mit Suche
- `/suche` – Suchergebnisse mit Filtern
- `/heim/[id]` – Heim-Detailseite
- `/anfrage/[id]` – Anfrageformular (Lead-Erfassung)
- `/danke` – Bestätigung
- `/pflegegrad-erklaerung` – Erklärung der Pflegegrade
