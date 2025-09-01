export interface CreateAccountNamespaceRequest {
  account_id: string;
  namespace_id: number;
  is_monitoring_enabled: boolean;
  monitoring_start_date?: string;
  monitoring_end_date?: string;
  created_by: string;
}