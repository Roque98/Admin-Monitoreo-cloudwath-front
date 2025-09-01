export interface BaseQueryParams {
  page?: number;
  pageSize?: number;
  sort?: string;
  order?: 'asc' | 'desc';
}

export interface AccountsQueryParams extends BaseQueryParams {
  is_active?: boolean;
  region?: string;
  q?: string; // search query
}

export interface MetricsQueryParams extends BaseQueryParams {
  namespace_id?: number;
  is_active?: boolean;
  q?: string;
}

export interface AlertsQueryParams extends BaseQueryParams {
  state?: string;
  is_active?: boolean;
  metric_id?: number;
}

export interface DataPointsQueryParams extends BaseQueryParams {
  metric_id: number;
  from: string; // ISO date
  to: string; // ISO date
  stat?: string; // statistic type
  dimensions?: string; // JSON string
}