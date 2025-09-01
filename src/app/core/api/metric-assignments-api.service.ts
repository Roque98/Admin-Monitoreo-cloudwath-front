import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BaseApiService } from './base-api.service';
import { 
  ConfigMetricAssignment, 
  CreateConfigMetricAssignmentRequest,
  PaginatedResponse,
  BaseQueryParams,
  ApiResponse
} from '../models';

interface AssignmentsQueryParams extends BaseQueryParams {
  config_id?: number;
  metric_id?: number;
  is_active?: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class MetricAssignmentsApiService extends BaseApiService<ConfigMetricAssignment, CreateConfigMetricAssignmentRequest, never> {
  protected override readonly endpoint = 'assignments';

  listAssignments(params: AssignmentsQueryParams = {}): Observable<PaginatedResponse<ConfigMetricAssignment>> {
    let httpParams = this.buildParams(params);
    
    if (params.config_id !== undefined) {
      httpParams = httpParams.set('config_id', params.config_id.toString());
    }
    if (params.metric_id !== undefined) {
      httpParams = httpParams.set('metric_id', params.metric_id.toString());
    }
    if (params.is_active !== undefined) {
      httpParams = httpParams.set('is_active', params.is_active.toString());
    }
    
    return this.http.get<PaginatedResponse<ConfigMetricAssignment>>(`${this.baseUrl}/${this.endpoint}`, { params: httpParams });
  }

  getAssignmentsByConfig(configId: number): Observable<PaginatedResponse<ConfigMetricAssignment>> {
    return this.listAssignments({ config_id: configId, is_active: true });
  }

  getAssignmentsByMetric(metricId: number): Observable<PaginatedResponse<ConfigMetricAssignment>> {
    return this.listAssignments({ metric_id: metricId, is_active: true });
  }

  bulkAssign(configId: number, metricIds: number[], assignedBy: string): Observable<ApiResponse<ConfigMetricAssignment[]>> {
    const payload = {
      config_id: configId,
      metric_ids: metricIds,
      assigned_by: assignedBy
    };
    return this.http.post<ApiResponse<ConfigMetricAssignment[]>>(`${this.baseUrl}/${this.endpoint}/bulk`, payload);
  }

  unassign(assignmentId: number): Observable<ApiResponse<void>> {
    return this.http.patch<ApiResponse<void>>(`${this.baseUrl}/${this.endpoint}/${assignmentId}/deactivate`, {});
  }

  updateThresholds(assignmentId: number, thresholds: { warning?: number; critical?: number }): Observable<ApiResponse<ConfigMetricAssignment>> {
    return this.http.patch<ApiResponse<ConfigMetricAssignment>>(`${this.baseUrl}/${this.endpoint}/${assignmentId}/thresholds`, thresholds);
  }
}