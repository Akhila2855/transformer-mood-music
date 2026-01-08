
export interface Song {
  title: string;
  artist: string;
  spotify_search_url: string;
}

export interface Activity {
  activity: string;
  reason: string;
}

export interface MoodResponse {
  mood_rating: number;
  emoji: string;
  songs: Song[];
  activities: Activity[];
}

export interface MoodState {
  rating: number;
  loading: boolean;
  data: MoodResponse | null;
  error: string | null;
}
