export interface LeaderboardEntry {
  rank: number;
  name: string;
  score: number;
  avatar?: string;
  change?: string;
}

export interface LeaderboardResponse {
  success: boolean;
  data: LeaderboardEntry[];
}

export interface LeaderboardState {
  entries: LeaderboardEntry[];
  isLoading: boolean;
  error: string | null;
  lastUpdated: Date | null;
}