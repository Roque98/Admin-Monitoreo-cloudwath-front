import { AggregationPeriod, ComparisonOperator, TreatMissingData } from './metric-configuration.interface';

export interface UpdateMetricConfigurationRequest {
  config_name?: string;
  polling_interval_minutes?: number;
  retention_days?: number;
  aggregation_period?: AggregationPeriod;
  threshold_warning?: number;
  threshold_critical?: number;
  comparison_operator?: ComparisonOperator;
  evaluation_periods?: number;
  datapoints_to_alarm?: number;
  treat_missing_data?: TreatMissingData;
  is_default?: boolean;
}