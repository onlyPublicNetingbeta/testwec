export interface NumberItem {
  id: string;
  value: number;
  created_at: string;
}

export interface StatsResponse {
  total: number;
  average: number;
  max: number;
  min: number;
}
