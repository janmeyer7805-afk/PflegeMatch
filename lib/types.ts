export type Availability = 'available' | 'waitlist' | 'full';

export interface Home {
  id: string;
  name: string;
  city: string;
  zip: string;
  address: string;
  distance_km: number | null;
  care_levels: number[];
  price_min: number;
  price_max: number;
  rating: number | null;
  review_count: number;
  description: string | null;
  features: string[] | null;
  availability: Availability;
  phone: string | null;
  email: string | null;
  image_url: string | null;
  created_at: string;
}

export interface Lead {
  id?: string;
  created_at?: string;
  name: string;
  phone: string;
  email?: string | null;
  home_id?: string | null;
  home_name?: string | null;
  care_level?: number | null;
  callback_time?: string | null;
  message?: string | null;
  status?: string;
}
