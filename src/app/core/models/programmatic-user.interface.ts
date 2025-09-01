export interface ProgrammaticUser {
  user_id: number;
  account_id: string;
  access_key_id: string;
  secret_key: string; // Never show complete in UI
  user_name: string;
  policy_arn: string;
  is_active: boolean;
  created_date: string;
  last_used_date?: string;
}