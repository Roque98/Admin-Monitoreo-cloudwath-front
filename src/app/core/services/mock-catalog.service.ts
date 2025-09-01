import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class MockCatalogService {

  getAwsRegions(): Observable<string[]> {
    return of([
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
    ]).pipe(delay(200));
  }

  getMetricUnits(): Observable<string[]> {
    return of([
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
    ]).pipe(delay(200));
  }

  getStatisticTypes(): Observable<{ value: string; label: string }[]> {
    return of([
      { value: 'Average', label: 'Average' },
      { value: 'Sum', label: 'Sum' },
      { value: 'Maximum', label: 'Maximum' },
      { value: 'Minimum', label: 'Minimum' },
      { value: 'SampleCount', label: 'Sample Count' }
    ]).pipe(delay(200));
  }

  getComparisonOperators(): Observable<{ value: string; label: string }[]> {
    return of([
      { value: 'GreaterThanThreshold', label: 'Greater than' },
      { value: 'GreaterThanOrEqualToThreshold', label: 'Greater than or equal to' },
      { value: 'LessThanThreshold', label: 'Less than' },
      { value: 'LessThanOrEqualToThreshold', label: 'Less than or equal to' }
    ]).pipe(delay(200));
  }

  getAggregationPeriods(): Observable<{ value: number; label: string }[]> {
    return of([
      { value: 60, label: '1 minute' },
      { value: 300, label: '5 minutes' },
      { value: 900, label: '15 minutes' },
      { value: 3600, label: '1 hour' },
      { value: 21600, label: '6 hours' },
      { value: 86400, label: '1 day' }
    ]).pipe(delay(200));
  }

  getTreatMissingDataOptions(): Observable<{ value: string; label: string }[]> {
    return of([
      { value: 'breaching', label: 'Treat missing data as breaching' },
      { value: 'notBreaching', label: 'Treat missing data as not breaching' },
      { value: 'ignore', label: 'Ignore missing data' },
      { value: 'missing', label: 'Missing data is treated as missing' }
    ]).pipe(delay(200));
  }

  getDefaultNamespaces(): Observable<{ name: string; description: string; service: string }[]> {
    return of([
      { name: 'AWS/ApplicationELB', description: 'Application Load Balancer', service: 'ELB' },
      { name: 'AWS/EC2', description: 'Elastic Compute Cloud', service: 'EC2' },
      { name: 'AWS/RDS', description: 'Relational Database Service', service: 'RDS' },
      { name: 'AWS/Lambda', description: 'AWS Lambda Functions', service: 'Lambda' },
      { name: 'AWS/DynamoDB', description: 'DynamoDB Tables', service: 'DynamoDB' },
      { name: 'AWS/S3', description: 'Simple Storage Service', service: 'S3' },
      { name: 'AWS/CloudFront', description: 'CloudFront Distributions', service: 'CloudFront' },
      { name: 'AWS/ECS', description: 'Elastic Container Service', service: 'ECS' },
      { name: 'AWS/EKS', description: 'Elastic Kubernetes Service', service: 'EKS' },
      { name: 'AWS/ElastiCache', description: 'ElastiCache Clusters', service: 'ElastiCache' }
    ]).pipe(delay(200));
  }

  getCommonDimensionTemplates(): Observable<{ namespace: string; dimensions: Record<string, string>[] }[]> {
    return of([
      {
        namespace: 'AWS/EC2',
        dimensions: [
          { InstanceId: 'i-1234567890abcdef0' },
          { InstanceType: 'm5.large' },
          { AvailabilityZone: 'us-east-1a' }
        ]
      },
      {
        namespace: 'AWS/RDS',
        dimensions: [
          { DBInstanceIdentifier: 'mydb-instance' },
          { DatabaseClass: 'db.t3.micro' }
        ]
      },
      {
        namespace: 'AWS/Lambda',
        dimensions: [
          { FunctionName: 'my-function' },
          { Resource: 'my-function:1' }
        ]
      },
      {
        namespace: 'AWS/ApplicationELB',
        dimensions: [
          { LoadBalancer: 'app/my-load-balancer/50dc6c495c0c9188' },
          { TargetGroup: 'targetgroup/my-targets/73e2d6bc24d8a067' }
        ]
      }
    ]).pipe(delay(200));
  }
}