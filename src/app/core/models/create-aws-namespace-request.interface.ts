export interface CreateAwsNamespaceRequest {
  namespace_name: string;
  namespace_description: string;
  service_name: string;
  is_custom: boolean;
  documentation_url?: string;
}