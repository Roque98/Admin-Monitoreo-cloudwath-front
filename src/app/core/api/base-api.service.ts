import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse, PaginatedResponse, BaseQueryParams } from '../models';

@Injectable({
  providedIn: 'root'
})
export abstract class BaseApiService<T, CreateRequest, UpdateRequest> {
  protected readonly http = inject(HttpClient);
  protected readonly baseUrl = environment.apiBaseUrl;
  protected abstract readonly endpoint: string;

  protected buildParams(params: BaseQueryParams): HttpParams {
    let httpParams = new HttpParams();
    
    if (params.page !== undefined) {
      httpParams = httpParams.set('page', params.page.toString());
    }
    if (params.pageSize !== undefined) {
      httpParams = httpParams.set('pageSize', params.pageSize.toString());
    }
    if (params.sort) {
      httpParams = httpParams.set('sort', params.sort);
    }
    if (params.order) {
      httpParams = httpParams.set('order', params.order);
    }
    
    return httpParams;
  }

  list(params: BaseQueryParams = {}): Observable<PaginatedResponse<T>> {
    const httpParams = this.buildParams(params);
    return this.http.get<PaginatedResponse<T>>(`${this.baseUrl}/${this.endpoint}`, { params: httpParams });
  }

  getById(id: string | number): Observable<ApiResponse<T>> {
    return this.http.get<ApiResponse<T>>(`${this.baseUrl}/${this.endpoint}/${id}`);
  }

  create(data: CreateRequest): Observable<ApiResponse<T>> {
    return this.http.post<ApiResponse<T>>(`${this.baseUrl}/${this.endpoint}`, data);
  }

  update(id: string | number, data: UpdateRequest): Observable<ApiResponse<T>> {
    return this.http.put<ApiResponse<T>>(`${this.baseUrl}/${this.endpoint}/${id}`, data);
  }

  delete(id: string | number): Observable<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(`${this.baseUrl}/${this.endpoint}/${id}`);
  }
}