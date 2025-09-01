import { StatisticType } from './cloudwatch-metric.interface';

export interface MetricDataPoint {
  datapoint_id: number;
  metric_id: number;
  timestamp_utc: string;
  value: number;
  unit: string;
  dimensions: Record<string, any>; // JSON object
  statistic_type: StatisticType;
  created_date: string;
}