export interface CreateConfigMetricAssignmentRequest {
  config_id: number;
  metric_id: number;
  override_threshold_warning?: number;
  override_threshold_critical?: number;
  assigned_by: string;
}