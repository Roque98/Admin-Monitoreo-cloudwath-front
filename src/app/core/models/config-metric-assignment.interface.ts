export interface ConfigMetricAssignment {
  config_metric_id: number;
  config_id: number;
  metric_id: number;
  override_threshold_warning?: number;
  override_threshold_critical?: number;
  is_active: boolean;
  assigned_date: string;
  assigned_by: string;
}