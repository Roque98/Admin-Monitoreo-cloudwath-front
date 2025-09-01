import { StatisticType } from './cloudwatch-metric.interface';

export interface UpdateCloudWatchMetricRequest {
  metric_name?: string;
  metric_description?: string;
  unit?: string;
  dimensions?: Record<string, any>;
  statistic_type?: StatisticType;
  is_active?: boolean;
}