import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpParams } from '@angular/common/http';
import { BaseApiService } from './base-api.service';
import { 
  ProgrammaticUser, 
  CreateProgrammaticUserRequest, 
  UpdateProgrammaticUserRequest,
  PaginatedResponse,
  BaseQueryParams,
  ApiResponse
} from '../models';

interface ProgrammaticUsersQueryParams extends BaseQueryParams {
  account_id?: string;
  is_active?: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class ProgrammaticUsersApiService extends BaseApiService<ProgrammaticUser, CreateProgrammaticUserRequest, UpdateProgrammaticUserRequest> {
  protected override readonly endpoint = 'programmatic-users';

  listByAccount(params: ProgrammaticUsersQueryParams): Observable<PaginatedResponse<ProgrammaticUser>> {
    let httpParams = this.buildParams(params);
    
    if (params.account_id) {
      httpParams = httpParams.set('account_id', params.account_id);
    }
    if (params.is_active !== undefined) {
      httpParams = httpParams.set('is_active', params.is_active.toString());
    }
    
    return this.http.get<PaginatedResponse<ProgrammaticUser>>(`${this.baseUrl}/${this.endpoint}`, { params: httpParams });
  }

  rotateCredentials(userId: number): Observable<ApiResponse<ProgrammaticUser>> {
    return this.http.post<ApiResponse<ProgrammaticUser>>(`${this.baseUrl}/${this.endpoint}/${userId}/rotate-credentials`, {});
  }

  getLastUsed(userId: number): Observable<ApiResponse<{ last_used_date: string; last_used_service: string }>> {
    return this.http.get<ApiResponse<{ last_used_date: string; last_used_service: string }>>(`${this.baseUrl}/${this.endpoint}/${userId}/last-used`);
  }

  maskSecretKey(secretKey: string): string {
    if (!secretKey || secretKey.length < 8) {
      return '***';
    }
    return secretKey.substring(0, 4) + '*'.repeat(secretKey.length - 8) + secretKey.substring(secretKey.length - 4);
  }

  validateAccessKeyFormat(accessKey: string): boolean {
    return /^AKIA[0-9A-Z]{16}$/.test(accessKey);
  }
}