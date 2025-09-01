export type StatisticType = 'Average' | 'Sum' | 'Maximum' | 'Minimum' | 'SampleCount';

export interface CloudWatchMetric {
  metric_id: number;
  namespace_id: number;
  metric_name: string;
  metric_description: string;
  unit: string;
  dimensions: Record<string, any>; // JSON object
  statistic_type: StatisticType;
  is_active: boolean;
  created_date: string;
}