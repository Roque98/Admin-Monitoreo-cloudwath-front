export type AggregationPeriod = 60 | 300 | 900 | 3600 | 21600 | 86400;
export type ComparisonOperator = 'GreaterThanThreshold' | 'GreaterThanOrEqualToThreshold' | 'LessThanThreshold' | 'LessThanOrEqualToThreshold';
export type TreatMissingData = 'breaching' | 'notBreaching' | 'ignore' | 'missing';

export interface MetricConfiguration {
  config_id: number;
  config_name: string;
  polling_interval_minutes: number;
  retention_days: number;
  aggregation_period: AggregationPeriod;
  threshold_warning?: number;
  threshold_critical?: number;
  comparison_operator: ComparisonOperator;
  evaluation_periods: number;
  datapoints_to_alarm: number;
  treat_missing_data: TreatMissingData;
  is_default: boolean;
  created_date: string;
  updated_date: string;
}