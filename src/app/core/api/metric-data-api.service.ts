import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpParams } from '@angular/common/http';
import { BaseApiService } from './base-api.service';
import { 
  MetricDataPoint,
  PaginatedResponse,
  DataPointsQueryParams,
  ApiResponse
} from '../models';

@Injectable({
  providedIn: 'root'
})
export class MetricDataApiService extends BaseApiService<MetricDataPoint, never, never> {
  protected override readonly endpoint = 'datapoints';

  getDataPoints(params: DataPointsQueryParams): Observable<PaginatedResponse<MetricDataPoint>> {
    let httpParams = this.buildParams(params);
    
    httpParams = httpParams.set('metric_id', params.metric_id.toString());
    httpParams = httpParams.set('from', params.from);
    httpParams = httpParams.set('to', params.to);
    
    if (params.stat) {
      httpParams = httpParams.set('stat', params.stat);
    }
    if (params.dimensions) {
      httpParams = httpParams.set('dimensions', params.dimensions);
    }
    
    return this.http.get<PaginatedResponse<MetricDataPoint>>(`${this.baseUrl}/${this.endpoint}`, { params: httpParams });
  }

  getTimeSeriesData(
    metricId: number, 
    from: string, 
    to: string, 
    aggregationPeriod: number = 300
  ): Observable<ApiResponse<{
    timestamps: string[];
    values: number[];
    unit: string;
    statistic: string;
  }>> {
    const httpParams = new HttpParams()
      .set('metric_id', metricId.toString())
      .set('from', from)
      .set('to', to)
      .set('period', aggregationPeriod.toString());
      
    return this.http.get<ApiResponse<{
      timestamps: string[];
      values: number[];
      unit: string;
      statistic: string;
    }>>(`${this.baseUrl}/${this.endpoint}/timeseries`, { params: httpParams });
  }

  exportToCsv(params: DataPointsQueryParams): Observable<Blob> {
    let httpParams = this.buildParams(params);
    
    httpParams = httpParams.set('metric_id', params.metric_id.toString());
    httpParams = httpParams.set('from', params.from);
    httpParams = httpParams.set('to', params.to);
    httpParams = httpParams.set('format', 'csv');
    
    if (params.stat) {
      httpParams = httpParams.set('stat', params.stat);
    }
    if (params.dimensions) {
      httpParams = httpParams.set('dimensions', params.dimensions);
    }
    
    return this.http.get(`${this.baseUrl}/${this.endpoint}/export`, {
      params: httpParams,
      responseType: 'blob'
    });
  }

  getLatestValue(metricId: number): Observable<ApiResponse<MetricDataPoint | null>> {
    return this.http.get<ApiResponse<MetricDataPoint | null>>(`${this.baseUrl}/${this.endpoint}/latest?metric_id=${metricId}`);
  }

  getDataPointsWithGaps(
    metricId: number, 
    from: string, 
    to: string
  ): Observable<ApiResponse<{
    dataPoints: MetricDataPoint[];
    gaps: { start: string; end: string; duration: number }[];
    coverage: number; // percentage
  }>> {
    const httpParams = new HttpParams()
      .set('metric_id', metricId.toString())
      .set('from', from)
      .set('to', to)
      .set('analyze_gaps', 'true');
      
    return this.http.get<ApiResponse<{
      dataPoints: MetricDataPoint[];
      gaps: { start: string; end: string; duration: number }[];
      coverage: number;
    }>>(`${this.baseUrl}/${this.endpoint}/analysis`, { params: httpParams });
  }
}