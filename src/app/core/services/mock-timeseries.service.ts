import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay, map } from 'rxjs/operators';
import { MetricDataPoint } from '../models';

@Injectable({
  providedIn: 'root'
})
export class MockTimeSeriesService {

  generateTimeSeries(
    metricId: number,
    from: string,
    to: string,
    aggregationPeriod: number = 300,
    baseValue: number = 50,
    unit: string = 'Count',
    statisticType: 'Average' | 'Sum' | 'Maximum' | 'Minimum' | 'SampleCount' = 'Average'
  ): Observable<{
    data: MetricDataPoint[];
    pagination: { page: number; pageSize: number; total: number; totalPages: number };
    success: boolean;
  }> {
    
    const fromDate = new Date(from);
    const toDate = new Date(to);
    const dataPoints: MetricDataPoint[] = [];
    let currentTime = fromDate;
    let dataPointId = 1;

    while (currentTime < toDate) {
      // Add some randomness - 20% chance of missing data to simulate gaps
      if (Math.random() > 0.2) {
        const noiseLevel = baseValue * 0.15; // ±15% noise
        const noise = (Math.random() - 0.5) * 2 * noiseLevel;
        
        // Add some trends
        const timeRatio = (currentTime.getTime() - fromDate.getTime()) / (toDate.getTime() - fromDate.getTime());
        const trend = Math.sin(timeRatio * Math.PI * 4) * baseValue * 0.3; // Sine wave trend
        
        let value = baseValue + noise + trend;

        // Adjust value based on statistic type
        switch (statisticType) {
          case 'Sum':
            value *= 10; // Sums are typically larger
            break;
          case 'Maximum':
            value += Math.abs(noise) * 2; // Maximums tend to be higher
            break;
          case 'Minimum':
            value -= Math.abs(noise) * 2; // Minimums tend to be lower
            break;
          case 'SampleCount':
            value = Math.max(1, Math.round(value / 10)); // Sample counts are usually small integers
            break;
        }

        value = Math.max(0, value); // Ensure non-negative values

        dataPoints.push({
          datapoint_id: dataPointId++,
          metric_id: metricId,
          timestamp_utc: currentTime.toISOString(),
          value: parseFloat(value.toFixed(2)),
          unit: unit,
          dimensions: { InstanceId: 'i-1234567890abcdef0', Environment: 'production' },
          statistic_type: statisticType,
          created_date: new Date().toISOString()
        });
      }

      currentTime = new Date(currentTime.getTime() + aggregationPeriod * 1000);
    }

    return of({
      data: dataPoints,
      pagination: {
        page: 1,
        pageSize: dataPoints.length,
        total: dataPoints.length,
        totalPages: 1
      },
      success: true
    }).pipe(delay(600)); // Simulate slower response for time series data
  }

  generateTimeSeriesForChart(
    metricId: number,
    from: string,
    to: string,
    aggregationPeriod: number = 300,
    baseValue: number = 50
  ): Observable<{
    data: {
      timestamps: string[];
      values: number[];
      unit: string;
      statistic: string;
    };
    success: boolean;
  }> {
    return this.generateTimeSeries(metricId, from, to, aggregationPeriod, baseValue).pipe(
      map(response => ({
        data: {
          timestamps: response.data.map(dp => dp.timestamp_utc),
          values: response.data.map(dp => dp.value),
          unit: response.data[0]?.unit || 'Count',
          statistic: response.data[0]?.statistic_type || 'Average'
        },
        success: true
      }))
    );
  }

  generateAlertThresholds(baseValue: number): { warning: number; critical: number } {
    return {
      warning: baseValue * 1.5,
      critical: baseValue * 2
    };
  }

  simulateDataGaps(): Observable<{
    data: {
      dataPoints: MetricDataPoint[];
      gaps: { start: string; end: string; duration: number }[];
      coverage: number;
    };
    success: boolean;
  }> {
    const now = new Date();
    const from = new Date(now.getTime() - 24 * 60 * 60 * 1000); // Last 24 hours
    
    return this.generateTimeSeries(1, from.toISOString(), now.toISOString()).pipe(
      map(response => {
        const dataPoints = response.data;
        const gaps: { start: string; end: string; duration: number }[] = [];
        
        // Simulate detecting gaps (simplified)
        let lastTimestamp: Date | null = null;
        dataPoints.forEach(dp => {
          const currentTimestamp = new Date(dp.timestamp_utc);
          if (lastTimestamp) {
            const gap = currentTimestamp.getTime() - lastTimestamp.getTime();
            if (gap > 600000) { // Gap longer than 10 minutes
              gaps.push({
                start: lastTimestamp.toISOString(),
                end: currentTimestamp.toISOString(),
                duration: gap / 1000 // in seconds
              });
            }
          }
          lastTimestamp = currentTimestamp;
        });

        const totalPossibleDataPoints = 24 * 60 / 5; // 5-minute intervals in 24 hours
        const coverage = (dataPoints.length / totalPossibleDataPoints) * 100;

        return {
          data: {
            dataPoints,
            gaps,
            coverage: parseFloat(coverage.toFixed(2))
          },
          success: true
        };
      })
    );
  }
}