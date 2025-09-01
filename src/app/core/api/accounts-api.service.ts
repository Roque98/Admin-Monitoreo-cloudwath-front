import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpParams } from '@angular/common/http';
import { BaseApiService } from './base-api.service';
import { 
  AwsAccount, 
  CreateAwsAccountRequest, 
  UpdateAwsAccountRequest,
  PaginatedResponse,
  AccountsQueryParams
} from '../models';

@Injectable({
  providedIn: 'root'
})
export class AccountsApiService extends BaseApiService<AwsAccount, CreateAwsAccountRequest, UpdateAwsAccountRequest> {
  protected override readonly endpoint = 'accounts';

  listAccounts(params: AccountsQueryParams = {}): Observable<PaginatedResponse<AwsAccount>> {
    let httpParams = this.buildParams(params);
    
    if (params.is_active !== undefined) {
      httpParams = httpParams.set('is_active', params.is_active.toString());
    }
    if (params.region) {
      httpParams = httpParams.set('region', params.region);
    }
    if (params.q) {
      httpParams = httpParams.set('q', params.q);
    }
    
    return this.http.get<PaginatedResponse<AwsAccount>>(`${this.baseUrl}/${this.endpoint}`, { params: httpParams });
  }

  getAccountById(accountId: string): Observable<AwsAccount> {
    return this.http.get<AwsAccount>(`${this.baseUrl}/${this.endpoint}/${accountId}`);
  }

  activateAccount(accountId: string): Observable<AwsAccount> {
    return this.http.patch<AwsAccount>(`${this.baseUrl}/${this.endpoint}/${accountId}/activate`, {});
  }

  deactivateAccount(accountId: string): Observable<AwsAccount> {
    return this.http.patch<AwsAccount>(`${this.baseUrl}/${this.endpoint}/${accountId}/deactivate`, {});
  }

  validateAccountId(accountId: string): boolean {
    return /^\d{12}$/.test(accountId);
  }

  getAccountRegions(): string[] {
    return [
      'us-east-1',
      'us-east-2', 
      'us-west-1',
      'us-west-2',
      'eu-west-1',
      'eu-west-2',
      'eu-west-3',
      'eu-central-1',
      'eu-north-1',
      'ap-northeast-1',
      'ap-northeast-2',
      'ap-southeast-1',
      'ap-southeast-2',
      'ap-south-1',
      'sa-east-1',
      'ca-central-1'
    ];
  }
}