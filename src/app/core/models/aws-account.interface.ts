export interface AwsAccount {
  account_id: string; // 12 digits
  account_name: string;
  account_alias?: string;
  region: string;
  is_active: boolean;
  created_date: string;
  updated_date: string;
  created_by: string;
}