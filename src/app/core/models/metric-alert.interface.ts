import { ComparisonOperator } from './metric-configuration.interface';

export type AlertState = 'OK' | 'ALARM' | 'INSUFFICIENT_DATA';

export interface MetricAlert {
  alert_id: number;
  metric_id: number;
  config_id: number;
  alert_name: string;
  alert_description: string;
  alert_state: AlertState;
  alert_reason?: string;
  threshold_value: number;
  comparison_operator: ComparisonOperator;
  evaluation_periods: number;
  datapoints_to_alarm: number;
  sns_topic_arn?: string;
  actions_enabled: boolean;
  is_active: boolean;
  state_updated_timestamp: string;
  created_date: string;
  updated_date: string;
}