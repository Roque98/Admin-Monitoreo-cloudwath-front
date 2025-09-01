import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BaseApiService } from './base-api.service';
import { 
  AccountNamespace, 
  CreateAccountNamespaceRequest,
  PaginatedResponse,
  BaseQueryParams,
  ApiResponse
} from '../models';

interface AccountNamespacesQueryParams extends BaseQueryParams {
  account_id?: string;
  namespace_id?: number;
  is_monitoring_enabled?: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class AccountNamespacesApiService extends BaseApiService<AccountNamespace, CreateAccountNamespaceRequest, never> {
  protected override readonly endpoint = 'accounts-namespaces';

  listAccountNamespaces(params: AccountNamespacesQueryParams = {}): Observable<PaginatedResponse<AccountNamespace>> {
    let httpParams = this.buildParams(params);
    
    if (params.account_id) {
      httpParams = httpParams.set('account_id', params.account_id);
    }
    if (params.namespace_id !== undefined) {
      httpParams = httpParams.set('namespace_id', params.namespace_id.toString());
    }
    if (params.is_monitoring_enabled !== undefined) {
      httpParams = httpParams.set('is_monitoring_enabled', params.is_monitoring_enabled.toString());
    }
    
    return this.http.get<PaginatedResponse<AccountNamespace>>(`${this.baseUrl}/${this.endpoint}`, { params: httpParams });
  }

  getNamespacesByAccount(accountId: string): Observable<PaginatedResponse<AccountNamespace>> {
    return this.listAccountNamespaces({ account_id: accountId });
  }

  getAccountsByNamespace(namespaceId: number): Observable<PaginatedResponse<AccountNamespace>> {
    return this.listAccountNamespaces({ namespace_id: namespaceId });
  }

  enableMonitoring(accountNamespaceId: number): Observable<ApiResponse<AccountNamespace>> {
    return this.http.patch<ApiResponse<AccountNamespace>>(`${this.baseUrl}/${this.endpoint}/${accountNamespaceId}/enable`, {});
  }

  disableMonitoring(accountNamespaceId: number): Observable<ApiResponse<AccountNamespace>> {
    return this.http.patch<ApiResponse<AccountNamespace>>(`${this.baseUrl}/${this.endpoint}/${accountNamespaceId}/disable`, {});
  }

  bulkAssignNamespaces(accountId: string, namespaceIds: number[], createdBy: string): Observable<ApiResponse<AccountNamespace[]>> {
    const payload = {
      account_id: accountId,
      namespace_ids: namespaceIds,
      created_by: createdBy
    };
    return this.http.post<ApiResponse<AccountNamespace[]>>(`${this.baseUrl}/${this.endpoint}/bulk`, payload);
  }

  setMonitoringPeriod(
    accountNamespaceId: number, 
    startDate: string, 
    endDate?: string
  ): Observable<ApiResponse<AccountNamespace>> {
    return this.http.patch<ApiResponse<AccountNamespace>>(`${this.baseUrl}/${this.endpoint}/${accountNamespaceId}/period`, {
      monitoring_start_date: startDate,
      monitoring_end_date: endDate
    });
  }
}