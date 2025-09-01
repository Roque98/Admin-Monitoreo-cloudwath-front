export interface CreateAwsAccountRequest {
  account_id: string;
  account_name: string;
  account_alias?: string;
  region: string;
  created_by: string;
}