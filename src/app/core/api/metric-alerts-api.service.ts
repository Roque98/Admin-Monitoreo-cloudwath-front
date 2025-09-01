import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BaseApiService } from './base-api.service';
import { 
  MetricAlert, 
  CreateMetricAlertRequest, 
  UpdateMetricAlertRequest,
  PaginatedResponse,
  AlertsQueryParams,
  ApiResponse
} from '../models';

@Injectable({
  providedIn: 'root'
})
export class MetricAlertsApiService extends BaseApiService<MetricAlert, CreateMetricAlertRequest, UpdateMetricAlertRequest> {
  protected override readonly endpoint = 'alerts';

  listAlerts(params: AlertsQueryParams = {}): Observable<PaginatedResponse<MetricAlert>> {
    let httpParams = this.buildParams(params);
    
    if (params.state) {
      httpParams = httpParams.set('state', params.state);
    }
    if (params.is_active !== undefined) {
      httpParams = httpParams.set('is_active', params.is_active.toString());
    }
    if (params.metric_id !== undefined) {
      httpParams = httpParams.set('metric_id', params.metric_id.toString());
    }
    
    return this.http.get<PaginatedResponse<MetricAlert>>(`${this.baseUrl}/${this.endpoint}`, { params: httpParams });
  }

  getAlertsByState(state: 'OK' | 'ALARM' | 'INSUFFICIENT_DATA'): Observable<PaginatedResponse<MetricAlert>> {
    return this.listAlerts({ state });
  }

  getActiveAlarms(): Observable<PaginatedResponse<MetricAlert>> {
    return this.listAlerts({ state: 'ALARM', is_active: true });
  }

  acknowledgeAlert(alertId: number): Observable<ApiResponse<MetricAlert>> {
    return this.http.post<ApiResponse<MetricAlert>>(`${this.baseUrl}/${this.endpoint}/${alertId}/ack`, {});
  }

  toggleActions(alertId: number, enabled: boolean): Observable<ApiResponse<MetricAlert>> {
    return this.http.post<ApiResponse<MetricAlert>>(`${this.baseUrl}/${this.endpoint}/${alertId}/toggle-actions`, { enabled });
  }

  testAlert(alertId: number): Observable<ApiResponse<{ success: boolean; message: string }>> {
    return this.http.post<ApiResponse<{ success: boolean; message: string }>>(`${this.baseUrl}/${this.endpoint}/${alertId}/test`, {});
  }

  getAlertHistory(alertId: number, days: number = 30): Observable<ApiResponse<any[]>> {
    return this.http.get<ApiResponse<any[]>>(`${this.baseUrl}/${this.endpoint}/${alertId}/history?days=${days}`);
  }

  getAlertStatistics(): Observable<ApiResponse<{
    total: number;
    byState: Record<string, number>;
    last24h: number;
    activeActions: number;
  }>> {
    return this.http.get<ApiResponse<{
      total: number;
      byState: Record<string, number>;
      last24h: number;
      activeActions: number;
    }>>(`${this.baseUrl}/${this.endpoint}/statistics`);
  }

  silenceAlert(alertId: number, duration: number): Observable<ApiResponse<MetricAlert>> {
    return this.http.post<ApiResponse<MetricAlert>>(`${this.baseUrl}/${this.endpoint}/${alertId}/silence`, { duration });
  }
}