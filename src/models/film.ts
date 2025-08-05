export interface Film {
  id: number;
  title: string;
  poster: string;
  price: number | null;
  paid: boolean;
  is_free: boolean;
  tariff_id: number | null;
  tags?: Tag[] | null;
  subscription_available: boolean;
}

export interface Tag {
  id: number;
  name: string;
  description: string;
  active: boolean;
}
