export interface Tariff {
  id: number;
  picture: string;
  blocks: {
    app: { title: string; description: string }[];
    tv: { title: string; description: string }[];
  };
  min_price?: number;
  title: string;
  tariff_variants: TariffVariant[] | null;
  description?: string;
}

export interface TariffVariant {
  id: number;
  tariff_id: number;
  price: number;
  period: string;
  tariff_title: string;
  tariff: Tariff;

  old_price: number | null;
  tag: string;
  discount: string;
  per_period: number;
}

export interface Subscription {
  id: string;
  price: number;
  status: string;
  UserID: number;
  auto_renewal: boolean;
  end_timestamp: string;
  tariff_variant: TariffVariant;
}

export interface SubscriptionConfig {
  created_at: string;
  field_type: string;
  id: number;
  name: string;
  title: string;
  updated_at: string;
  value: string;
}
