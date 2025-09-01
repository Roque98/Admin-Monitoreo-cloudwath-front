import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BaseApiService } from './base-api.service';
import { 
  MetricConfiguration, 
  CreateMetricConfigurationRequest, 
  UpdateMetricConfigurationRequest,
  PaginatedResponse,
  BaseQueryParams,
  ApiResponse
} from '../models';

interface MetricConfigsQueryParams extends BaseQueryParams {
  is_default?: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class MetricConfigsApiService extends BaseApiService<MetricConfiguration, CreateMetricConfigurationRequest, UpdateMetricConfigurationRequest> {
  protected override readonly endpoint = 'configs';

  listConfigs(params: MetricConfigsQueryParams = {}): Observable<PaginatedResponse<MetricConfiguration>> {
    let httpParams = this.buildParams(params);
    
    if (params.is_default !== undefined) {
      httpParams = httpParams.set('is_default', params.is_default.toString());
    }
    
    return this.http.get<PaginatedResponse<MetricConfiguration>>(`${this.baseUrl}/${this.endpoint}`, { params: httpParams });
  }

  getDefaultConfigs(): Observable<PaginatedResponse<MetricConfiguration>> {
    return this.listConfigs({ is_default: true });
  }

  setAsDefault(configId: number): Observable<ApiResponse<MetricConfiguration>> {
    return this.http.patch<ApiResponse<MetricConfiguration>>(`${this.baseUrl}/${this.endpoint}/${configId}/set-default`, {});
  }

  validatePollingInterval(minutes: number): boolean {
    return minutes >= 1 && minutes <= 1440; // 1 minute to 24 hours
  }

  validateRetentionDays(days: number): boolean {
    return days >= 1 && days <= 2557; // AWS CloudWatch retention limits
  }

  validateEvaluationPeriods(periods: number): boolean {
    return periods >= 1 && periods <= 5;
  }

  validateDatapointsToAlarm(datapoints: number, evaluationPeriods: number): boolean {
    return datapoints >= 1 && datapoints <= evaluationPeriods;
  }

  getAggregationPeriods(): { value: number; label: string }[] {
    return [
      { value: 60, label: '1 minute' },
      { value: 300, label: '5 minutes' },
      { value: 900, label: '15 minutes' },
      { value: 3600, label: '1 hour' },
      { value: 21600, label: '6 hours' },
      { value: 86400, label: '1 day' }
    ];
  }

  getComparisonOperators(): { value: string; label: string }[] {
    return [
      { value: 'GreaterThanThreshold', label: 'Greater than threshold' },
      { value: 'GreaterThanOrEqualToThreshold', label: 'Greater than or equal to threshold' },
      { value: 'LessThanThreshold', label: 'Less than threshold' },
      { value: 'LessThanOrEqualToThreshold', label: 'Less than or equal to threshold' }
    ];
  }

  getTreatMissingDataOptions(): { value: string; label: string }[] {
    return [
      { value: 'breaching', label: 'Treat missing data as breaching threshold' },
      { value: 'notBreaching', label: 'Treat missing data as not breaching threshold' },
      { value: 'ignore', label: 'Ignore missing data' },
      { value: 'missing', label: 'Treat missing data as missing' }
    ];
  }
}