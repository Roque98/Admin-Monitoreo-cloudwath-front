import { StatisticType } from './cloudwatch-metric.interface';

export interface CreateCloudWatchMetricRequest {
  namespace_id: number;
  metric_name: string;
  metric_description: string;
  unit: string;
  dimensions: Record<string, any>;
  statistic_type: StatisticType;
}