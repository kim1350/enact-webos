export interface IProfile {
  BirthDate?: string;
  avatar_file_url?: string;
  email?: string;
  id?: number;
  name?: string | null;
  phone?: string;
  sex?: "male" | "female";
}

export interface ISubscription {
  UserID: number;
  auto_renewal: boolean;
  created_at: string;
  end_timestamp: string;
  gift: boolean | null;
  id: number;
  parent_id: number | null;
  price: number;
  start_timestamp: string;
  status: string;
  tariff_variant: {
    active: boolean;
    discount: string;
    id: number;
    old_price: number | null;
    per_period: number;
    period: string;
    price: number;
    tag: string;
    tariff: {
      active: boolean;
      blocks: unknown | null;
      description: string;
      id: number;
      tariff_variants: unknown | null;
      title: string;
    };
    tariff_id: number;
    tariff_title: string;
  };
  tariff_variant_id: number;
  updated_at: string;
  user_promo_id: number;
}

export interface IFaq {
  active: boolean;
  description: string;
  id: number;
  title: string;
}
