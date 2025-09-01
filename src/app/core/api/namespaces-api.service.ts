import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BaseApiService } from './base-api.service';
import { 
  AwsNamespace, 
  CreateAwsNamespaceRequest, 
  PaginatedResponse,
  BaseQueryParams,
  ApiResponse
} from '../models';

interface NamespacesQueryParams extends BaseQueryParams {
  is_custom?: boolean;
  service_name?: string;
}

@Injectable({
  providedIn: 'root'
})
export class NamespacesApiService extends BaseApiService<AwsNamespace, CreateAwsNamespaceRequest, never> {
  protected override readonly endpoint = 'namespaces';

  listNamespaces(params: NamespacesQueryParams = {}): Observable<PaginatedResponse<AwsNamespace>> {
    let httpParams = this.buildParams(params);
    
    if (params.is_custom !== undefined) {
      httpParams = httpParams.set('is_custom', params.is_custom.toString());
    }
    if (params.service_name) {
      httpParams = httpParams.set('service_name', params.service_name);
    }
    
    return this.http.get<PaginatedResponse<AwsNamespace>>(`${this.baseUrl}/${this.endpoint}`, { params: httpParams });
  }

  getStandardNamespaces(): Observable<PaginatedResponse<AwsNamespace>> {
    return this.listNamespaces({ is_custom: false });
  }

  getCustomNamespaces(): Observable<PaginatedResponse<AwsNamespace>> {
    return this.listNamespaces({ is_custom: true });
  }

  validateNamespaceName(name: string): boolean {
    return /^[a-zA-Z0-9_\-\/]+$/.test(name) && name.length <= 255;
  }

  getDefaultAwsNamespaces(): string[] {
    return [
      'AWS/ApplicationELB',
      'AWS/AutoScaling',
      'AWS/Billing',
      'AWS/CloudFront',
      'AWS/CloudWatch',
      'AWS/DynamoDB',
      'AWS/EBS',
      'AWS/EC2',
      'AWS/ECS',
      'AWS/EKS',
      'AWS/ElastiCache',
      'AWS/ES',
      'AWS/Lambda',
      'AWS/NetworkELB',
      'AWS/RDS',
      'AWS/Route53',
      'AWS/S3',
      'AWS/SNS',
      'AWS/SQS'
    ];
  }
}