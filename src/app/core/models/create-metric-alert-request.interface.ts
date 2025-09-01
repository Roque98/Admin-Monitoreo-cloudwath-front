import { ComparisonOperator } from './metric-configuration.interface';

export interface CreateMetricAlertRequest {
  metric_id: number;
  config_id: number;
  alert_name: string;
  alert_description: string;
  threshold_value: number;
  comparison_operator: ComparisonOperator;
  evaluation_periods: number;
  datapoints_to_alarm: number;
  sns_topic_arn?: string;
  actions_enabled: boolean;
}