create table homes (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  city text not null,
  zip text not null,
  address text not null,
  distance_km numeric,
  care_levels int[] not null,
  price_min int not null,
  price_max int not null,
  rating numeric(2,1),
  review_count int default 0,
  description text,
  features text[],
  availability text check (availability in ('available','waitlist','full')) default 'available',
  phone text,
  email text,
  image_url text,
  created_at timestamptz default now()
);

create table leads (
  id uuid default gen_random_uuid() primary key,
  created_at timestamptz default now(),
  name text not null,
  phone text not null,
  email text,
  home_id uuid references homes(id),
  home_name text,
  care_level int,
  callback_time text,
  message text,
  status text default 'new'
);

insert into homes (name, city, zip, address, distance_km, care_levels, price_min, price_max, rating, review_count, description, features, availability, phone) values
('Seniorenstift Am Bunten Garten', 'Mönchengladbach', '41236', 'Gartenstraße 14', 2.1, '{1,2,3,4,5}', 2680, 3100, 4.1, 23, 'Ruhige Lage im Grünen mit großem Garten. Demenzstation vorhanden.', '{"Einzelzimmer","Garten","Demenzbetreuung","Physiotherapie","Friseur","WLAN"}', 'available', '02161 123456'),
('AWO Seniorenzentrum Hardter Wald', 'Mönchengladbach', '41169', 'Waldweg 8', 4.3, '{2,3,4,5}', 2900, 3400, 4.7, 41, 'Preisgekröntes Heim mit hoher Pflegequalität. Derzeit Warteliste.', '{"Einzelzimmer","Kapelle","Ergotherapie","Rollstuhlgerecht","Garten"}', 'waitlist', '02161 654321'),
('Caritas Seniorenheim St. Elisabeth', 'Krefeld', '47798', 'Elisabethstraße 22', 18.4, '{1,2,3,4,5}', 2500, 2950, 3.9, 18, 'Konfessionelles Heim in zentraler Lage. Günstigste Preise der Region.', '{"Einzelzimmer","Kapelle","Cafeteria","Garten","Wäscheservice"}', 'available', '02151 987654'),
('Alloheim Senioren-Residenz Düsseldorf Süd', 'Düsseldorf', '40229', 'Kölner Landstraße 101', 32.0, '{2,3,4,5}', 3200, 3800, 4.3, 56, 'Modernes Heim mit gehobener Ausstattung. Alle Zimmer mit Balkon.', '{"Einzelzimmer","Balkon","Demenzstation","Physiotherapie","Friseur","WLAN","Ergotherapie"}', 'available', '0211 445566'),
('Evangelisches Seniorenzentrum Neuss', 'Neuss', '41460', 'Kirchgasse 5', 22.1, '{1,2,3,4}', 2750, 3200, 4.5, 34, 'Familiäre Atmosphäre, kleines Heim mit 45 Plätzen. Sehr persönliche Betreuung.', '{"Einzelzimmer","Garten","Wäscheservice","Rollstuhlgerecht","Cafeteria"}', 'available', '02131 778899'),
('Vitanas Senioren Centrum Aachen', 'Aachen', '52062', 'Adalbertsteinweg 33', 55.3, '{3,4,5}', 3100, 3600, 4.0, 29, 'Spezialisiert auf schwere Pflegegrade und Demenz. Erfahrenes Fachpersonal.', '{"Demenzstation","Intensivpflege","Physiotherapie","Ergotherapie","WLAN","Einzelzimmer"}', 'waitlist', '0241 334455');
