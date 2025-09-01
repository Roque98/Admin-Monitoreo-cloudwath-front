# CloudWatch Monitor Admin API Specification

## Overview

This document describes the RESTful API for the CloudWatch Monitor Admin panel. The API provides endpoints for managing AWS accounts, programmatic users, namespaces, metrics, configurations, assignments, alerts, and time series data.

**Base URL**: `https://api.cloudwatch-monitor.com/api`
**Version**: 1.0.0
**Authentication**: API Key (x-api-key header)

## Common Patterns

### Pagination
All list endpoints support pagination with the following query parameters:
- `page` (integer): Page number (1-based, default: 1)
- `pageSize` (integer): Number of items per page (default: 10, max: 100)
- `sort` (string): Field to sort by
- `order` (string): Sort order ("asc" or "desc", default: "asc")

### Response Format
All responses follow this structure:

```json
{
  "data": <response_data>,
  "pagination": {
    "page": 1,
    "pageSize": 10,
    "total": 150,
    "totalPages": 15
  },
  "success": true,
  "message": "Optional message"
}
```

### Error Responses
Error responses follow this format:

```json
{
  "error": "ValidationError",
  "message": "Invalid account ID format",
  "statusCode": 400,
  "timestamp": "2024-02-15T10:30:00.000Z"
}
```

## Endpoints

### AWS Accounts

#### List Accounts
```
GET /accounts
```

**Query Parameters:**
- `page` (integer): Page number
- `pageSize` (integer): Items per page
- `is_active` (boolean): Filter by status
- `region` (string): Filter by AWS region
- `q` (string): Search query (searches name, alias)

**Response:**
```json
{
  "data": [
    {
      "account_id": "123456789012",
      "account_name": "Production Account",
      "account_alias": "prod-account",
      "region": "us-east-1",
      "is_active": true,
      "created_date": "2024-01-15T10:30:00.000Z",
      "updated_date": "2024-02-01T14:45:00.000Z",
      "created_by": "admin@company.com"
    }
  ],
  "pagination": {...},
  "success": true
}
```

#### Get Account by ID
```
GET /accounts/{account_id}
```

**Parameters:**
- `account_id` (string): 12-digit AWS account ID

#### Create Account
```
POST /accounts
```

**Request Body:**
```json
{
  "account_id": "123456789012",
  "account_name": "Production Account",
  "account_alias": "prod-account",
  "region": "us-east-1",
  "created_by": "admin@company.com"
}
```

#### Update Account
```
PUT /accounts/{account_id}
```

**Request Body:**
```json
{
  "account_name": "Updated Account Name",
  "account_alias": "new-alias",
  "region": "us-west-2",
  "is_active": true
}
```

#### Delete Account
```
DELETE /accounts/{account_id}
```

#### Activate Account
```
PATCH /accounts/{account_id}/activate
```

#### Deactivate Account
```
PATCH /accounts/{account_id}/deactivate
```

### Programmatic Users

#### List Users
```
GET /programmatic-users
```

**Query Parameters:**
- `account_id` (string): Filter by account ID
- `is_active` (boolean): Filter by status

**Response:**
```json
{
  "data": [
    {
      "user_id": 1001,
      "account_id": "123456789012",
      "access_key_id": "AKIAIOSFODNN7EXAMPLE",
      "secret_key": "wJal****PLEKEY", // Masked in responses
      "user_name": "cloudwatch-monitor-prod",
      "policy_arn": "arn:aws:iam::123456789012:policy/CloudWatchReadOnlyAccess",
      "is_active": true,
      "created_date": "2024-01-15T10:45:00.000Z",
      "last_used_date": "2024-02-15T14:30:00.000Z"
    }
  ],
  "pagination": {...},
  "success": true
}
```

#### Rotate User Credentials
```
POST /programmatic-users/{user_id}/rotate-credentials
```

#### Get Last Used Information
```
GET /programmatic-users/{user_id}/last-used
```

### AWS Namespaces

#### List Namespaces
```
GET /namespaces
```

**Query Parameters:**
- `is_custom` (boolean): Filter by custom/standard
- `service_name` (string): Filter by service

**Response:**
```json
{
  "data": [
    {
      "namespace_id": 1,
      "namespace_name": "AWS/ApplicationELB",
      "namespace_description": "Application Load Balancer metrics",
      "service_name": "ApplicationELB",
      "is_custom": false,
      "documentation_url": "https://docs.aws.amazon.com/...",
      "created_date": "2024-01-01T00:00:00.000Z"
    }
  ],
  "pagination": {...},
  "success": true
}
```

#### Create Custom Namespace
```
POST /namespaces
```

**Request Body:**
```json
{
  "namespace_name": "MyCompany/Application",
  "namespace_description": "Custom application metrics",
  "service_name": "CustomApp",
  "is_custom": true,
  "documentation_url": "https://docs.mycompany.com/metrics"
}
```

### CloudWatch Metrics

#### List Metrics
```
GET /metrics
```

**Query Parameters:**
- `namespace_id` (integer): Filter by namespace
- `is_active` (boolean): Filter by status
- `q` (string): Search query

**Response:**
```json
{
  "data": [
    {
      "metric_id": 1001,
      "namespace_id": 2,
      "metric_name": "CPUUtilization",
      "metric_description": "The percentage of allocated EC2 compute units",
      "unit": "Percent",
      "dimensions": {
        "InstanceId": "i-1234567890abcdef0"
      },
      "statistic_type": "Average",
      "is_active": true,
      "created_date": "2024-01-15T10:30:00.000Z"
    }
  ],
  "pagination": {...},
  "success": true
}
```

#### Get Latest Data Points
```
GET /metrics/{metric_id}/datapoints/latest?limit=20
```

### Metric Configurations

#### List Configurations
```
GET /configs
```

**Query Parameters:**
- `is_default` (boolean): Filter by default status

**Response:**
```json
{
  "data": [
    {
      "config_id": 1,
      "config_name": "Default EC2 Configuration",
      "polling_interval_minutes": 5,
      "retention_days": 30,
      "aggregation_period": 300,
      "threshold_warning": 75.0,
      "threshold_critical": 90.0,
      "comparison_operator": "GreaterThanThreshold",
      "evaluation_periods": 2,
      "datapoints_to_alarm": 2,
      "treat_missing_data": "notBreaching",
      "is_default": true,
      "created_date": "2024-01-01T00:00:00.000Z",
      "updated_date": "2024-01-15T10:30:00.000Z"
    }
  ],
  "pagination": {...},
  "success": true
}
```

### Metric Alerts

#### List Alerts
```
GET /alerts
```

**Query Parameters:**
- `state` (string): Filter by alert state ("OK", "ALARM", "INSUFFICIENT_DATA")
- `is_active` (boolean): Filter by status
- `metric_id` (integer): Filter by metric

**Response:**
```json
{
  "data": [
    {
      "alert_id": 1,
      "metric_id": 1001,
      "config_id": 1,
      "alert_name": "EC2 High CPU Usage",
      "alert_description": "Alert when EC2 instance CPU utilization exceeds threshold",
      "alert_state": "ALARM",
      "alert_reason": "Threshold Crossed: 2 out of the last 2 datapoints...",
      "threshold_value": 75.0,
      "comparison_operator": "GreaterThanThreshold",
      "evaluation_periods": 2,
      "datapoints_to_alarm": 2,
      "sns_topic_arn": "arn:aws:sns:us-east-1:123456789012:alerts",
      "actions_enabled": true,
      "is_active": true,
      "state_updated_timestamp": "2024-02-15T14:23:00.000Z",
      "created_date": "2024-01-15T10:40:00.000Z",
      "updated_date": "2024-02-15T14:23:00.000Z"
    }
  ],
  "pagination": {...},
  "success": true
}
```

#### Acknowledge Alert
```
POST /alerts/{alert_id}/ack
```

#### Toggle Alert Actions
```
POST /alerts/{alert_id}/toggle-actions
```

**Request Body:**
```json
{
  "enabled": true
}
```

#### Get Alert Statistics
```
GET /alerts/statistics
```

**Response:**
```json
{
  "data": {
    "total": 156,
    "byState": {
      "OK": 89,
      "ALARM": 12,
      "INSUFFICIENT_DATA": 55
    },
    "last24h": 23,
    "activeActions": 145
  },
  "success": true
}
```

### Time Series Data

#### Get Data Points
```
GET /datapoints
```

**Query Parameters:**
- `metric_id` (integer, required): Metric ID
- `from` (string, required): Start timestamp (ISO 8601)
- `to` (string, required): End timestamp (ISO 8601)
- `stat` (string): Statistic type
- `dimensions` (string): JSON-encoded dimensions filter

**Response:**
```json
{
  "data": [
    {
      "datapoint_id": 12345,
      "metric_id": 1001,
      "timestamp_utc": "2024-02-15T14:00:00.000Z",
      "value": 68.5,
      "unit": "Percent",
      "dimensions": {
        "InstanceId": "i-1234567890abcdef0"
      },
      "statistic_type": "Average",
      "created_date": "2024-02-15T14:05:00.000Z"
    }
  ],
  "pagination": {...},
  "success": true
}
```

#### Get Time Series for Charts
```
GET /datapoints/timeseries
```

**Query Parameters:**
- `metric_id` (integer, required)
- `from` (string, required)
- `to` (string, required)
- `period` (integer): Aggregation period in seconds

**Response:**
```json
{
  "data": {
    "timestamps": [
      "2024-02-15T14:00:00.000Z",
      "2024-02-15T14:05:00.000Z"
    ],
    "values": [68.5, 72.3],
    "unit": "Percent",
    "statistic": "Average"
  },
  "success": true
}
```

#### Export Data Points
```
GET /datapoints/export?format=csv&metric_id=1001&from=2024-02-15T00:00:00.000Z&to=2024-02-15T23:59:59.000Z
```

Returns CSV file download.

### Config Metric Assignments

#### List Assignments
```
GET /assignments
```

**Query Parameters:**
- `config_id` (integer): Filter by configuration
- `metric_id` (integer): Filter by metric
- `is_active` (boolean): Filter by status

#### Bulk Assign Metrics
```
POST /assignments/bulk
```

**Request Body:**
```json
{
  "config_id": 1,
  "metric_ids": [1001, 1002, 1003],
  "assigned_by": "admin@company.com"
}
```

### Account Namespace Relationships

#### List Account-Namespace Relationships
```
GET /accounts-namespaces
```

**Query Parameters:**
- `account_id` (string): Filter by account
- `namespace_id` (integer): Filter by namespace
- `is_monitoring_enabled` (boolean): Filter by monitoring status

#### Enable Monitoring
```
PATCH /accounts-namespaces/{account_namespace_id}/enable
```

#### Disable Monitoring
```
PATCH /accounts-namespaces/{account_namespace_id}/disable
```

## Example Usage

### cURL Examples

#### Create a new AWS account:
```bash
curl -X POST "https://api.cloudwatch-monitor.com/api/accounts" \
  -H "x-api-key: your-api-key" \
  -H "Content-Type: application/json" \
  -d '{
    "account_id": "123456789012",
    "account_name": "My Production Account",
    "region": "us-east-1",
    "created_by": "admin@company.com"
  }'
```

#### Get alerts in ALARM state:
```bash
curl -X GET "https://api.cloudwatch-monitor.com/api/alerts?state=ALARM&is_active=true" \
  -H "x-api-key: your-api-key"
```

#### Get time series data for a metric:
```bash
curl -X GET "https://api.cloudwatch-monitor.com/api/datapoints/timeseries?metric_id=1001&from=2024-02-15T00:00:00.000Z&to=2024-02-15T23:59:59.000Z&period=300" \
  -H "x-api-key: your-api-key"
```

## Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request (validation error)
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `409` - Conflict (duplicate resource)
- `422` - Unprocessable Entity
- `500` - Internal Server Error
- `503` - Service Unavailable

## Rate Limits

- **Standard endpoints**: 1000 requests per minute
- **Data export endpoints**: 100 requests per minute
- **Bulk operations**: 50 requests per minute

## Webhooks

The API supports webhooks for real-time notifications:

### Alert State Changes
```
POST /webhooks/alerts
```

Payload includes alert details and state transition information.

### Metric Threshold Violations
```
POST /webhooks/thresholds
```

Payload includes metric data and threshold information.