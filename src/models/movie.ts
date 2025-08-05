export interface Quality {
  bitrate: number;
  height: number;
  playlist: string;
  width: number;
}

export interface UserProgress {
  episode_id: number;
  progress: number;
}

export interface VodInfo {
  age_rating: number;
  cast_members: string[];
  countries: string[];
  description: string | null;
  directors: string[];
  genres: string[];
  id: number;
  audiotrack: string | null;
  subtitles: string | null;
  imdb_rating: number | null;
  kinopoisk_rating: number | null;
  most_rating: number | null;
  premier_date: string;
  trailers: Trailer[] | null;
  vod_id: number;
}
export type Season = {
  id: number;
  season_number: number;
  title: string;
  vod_id: number;
  episodes: any[] | null;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
};
export interface VodDetail {
  active: boolean;
  seasons_count?: number;
  episodes_count?: number;
  audiotrack: string | null;
  avatar_file_url: string | null;
  can_rate: boolean;
  created_at: string;
  description: string;
  duration: number | null;
  id: number;
  is_free: boolean;
  liked: boolean;
  likes_count: number;
  name: string | null;
  paid: boolean;
  picture: string;
  poster: string;
  price: number | null;
  rating: number;
  rating_count: number;
  ratingable_id: number;
  ratingable_type: string;
  release_date: string;
  review: any | null;
  review_count: number;
  review_created_at: string;
  review_id: number;
  review_likes_count: number;
  review_overall_rating: number;
  reviews: any[];
  seasons: Season[];
  subscription_available: boolean;
  subtitle: string | null;
  tariff_id: number | null;
  title: string;
  title_picture: string;
  type: string;
  user_progress: UserProgress;
  viewed: boolean;
  vod_info: VodInfo;
}

export interface Trailer {
  trailer: string;
  thumbnail: string;
}
