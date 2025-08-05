import { Quality } from "./movie";

export interface Episode {
  id: number;
  title: string;
  description: string;
  duration: number;
  episode_number: number;
  progress: number;
  picture: string;
  qualities: Quality[];
  release_date: string;
  season_id: number | null;
  season_number: number;
  video_url: string;
  vod_id: number;
  vod_title: string;
  vod_type: "movie" | "serial";
  active: boolean;
  available_at?: string;
  prev_episode_id?: number | null;
  next_episode_id?: number | null;
}
