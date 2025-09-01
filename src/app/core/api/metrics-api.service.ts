import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BaseApiService } from './base-api.service';
import { 
  CloudWatchMetric, 
  CreateCloudWatchMetricRequest, 
  UpdateCloudWatchMetricRequest,
  PaginatedResponse,
  MetricsQueryParams,
  ApiResponse
} from '../models';

@Injectable({
  providedIn: 'root'
})
export class MetricsApiService extends BaseApiService<CloudWatchMetric, CreateCloudWatchMetricRequest, UpdateCloudWatchMetricRequest> {
  protected override readonly endpoint = 'metrics';

  listMetrics(params: MetricsQueryParams = {}): Observable<PaginatedResponse<CloudWatchMetric>> {
    let httpParams = this.buildParams(params);
    
    if (params.namespace_id !== undefined) {
      httpParams = httpParams.set('namespace_id', params.namespace_id.toString());
    }
    if (params.is_active !== undefined) {
      httpParams = httpParams.set('is_active', params.is_active.toString());
    }
    if (params.q) {
      httpParams = httpParams.set('q', params.q);
    }
    
    return this.http.get<PaginatedResponse<CloudWatchMetric>>(`${this.baseUrl}/${this.endpoint}`, { params: httpParams });
  }

  getMetricsByNamespace(namespaceId: number): Observable<PaginatedResponse<CloudWatchMetric>> {
    return this.listMetrics({ namespace_id: namespaceId, is_active: true });
  }

  validateDimensions(dimensions: string): { valid: boolean; error?: string; parsed?: Record<string, any> } {
    try {
      const parsed = JSON.parse(dimensions);
      if (typeof parsed !== 'object' || Array.isArray(parsed)) {
        return { valid: false, error: 'Dimensions must be a JSON object' };
      }
      return { valid: true, parsed };
    } catch (e) {
      return { valid: false, error: 'Invalid JSON format' };
    }
  }

  getLastDataPoints(metricId: number, limit: number = 20): Observable<ApiResponse<any[]>> {
    const httpParams = { limit: limit.toString() };
    return this.http.get<ApiResponse<any[]>>(`${this.baseUrl}/${this.endpoint}/${metricId}/datapoints/latest`, { params: httpParams });
  }

  activateMetric(metricId: number): Observable<ApiResponse<CloudWatchMetric>> {
    return this.http.patch<ApiResponse<CloudWatchMetric>>(`${this.baseUrl}/${this.endpoint}/${metricId}/activate`, {});
  }

  deactivateMetric(metricId: number): Observable<ApiResponse<CloudWatchMetric>> {
    return this.http.patch<ApiResponse<CloudWatchMetric>>(`${this.baseUrl}/${this.endpoint}/${metricId}/deactivate`, {});
  }

  getCommonUnits(): string[] {
    return [
      'None',
      'Seconds',
      'Microseconds', 
      'Milliseconds',
      'Bytes',
      'Kilobytes',
      'Megabytes',
      'Gigabytes',
      'Terabytes',
      'Bits',
      'Kilobits',
      'Megabits',
      'Gigabits',
      'Terabits',
      'Percent',
      'Count',
      'Count/Second'
    ];
  }
}