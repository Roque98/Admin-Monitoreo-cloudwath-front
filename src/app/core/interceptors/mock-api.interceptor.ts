import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, delay, map, throwError } from 'rxjs';
import { environment } from '../../../environments/environment';

export const mockApiInterceptor: HttpInterceptorFn = (req, next) => {
  if (!environment.useMockApi || !req.url.includes('/api/')) {
    return next(req);
  }

  const http = inject(HttpClient);

  // Extract the endpoint from URL
  const urlParts = req.url.split('/api/');
  if (urlParts.length < 2) {
    return next(req);
  }

  const endpoint = urlParts[1];
  const [resource, id] = endpoint.split('/');

  // Handle different HTTP methods
  return handleMockRequest(http, req.method, resource, id, req.params, req.body);
};

function handleMockRequest(
  http: HttpClient,
  method: string,
  resource: string,
  id?: string,
  params?: any,
  body?: any
): Observable<HttpResponse<any>> {
  
  const mockFilePath = `assets/mock/${resource}.json`;

  switch (method) {
    case 'GET':
      return http.get<any[]>(mockFilePath).pipe(
        map(data => {
          let result = data;

          // Handle specific resource by ID
          if (id) {
            const item = data.find((item: any) => 
              item.id === id || 
              item.account_id === id || 
              item.user_id === parseInt(id) ||
              item.namespace_id === parseInt(id) ||
              item.metric_id === parseInt(id) ||
              item.config_id === parseInt(id) ||
              item.alert_id === parseInt(id)
            );
            if (!item) {
              throw new Error('Not found');
            }
            return new HttpResponse({
              status: 200,
              body: { data: item, success: true }
            });
          }

          // Apply filters from query params
          if (params) {
            const queryParams = params.keys();
            queryParams.forEach((key: string) => {
              const value = params.get(key);
              if (value && key !== 'page' && key !== 'pageSize' && key !== 'sort' && key !== 'order') {
                if (key === 'is_active' || key === 'actions_enabled') {
                  result = result.filter((item: any) => item[key] === (value === 'true'));
                } else if (key === 'q') {
                  // Search query
                  result = result.filter((item: any) => 
                    Object.values(item).some(val => 
                      typeof val === 'string' && val.toLowerCase().includes(value.toLowerCase())
                    )
                  );
                } else {
                  result = result.filter((item: any) => item[key] === value);
                }
              }
            });

            // Handle pagination
            const page = parseInt(params.get('page')) || 1;
            const pageSize = parseInt(params.get('pageSize')) || 10;
            const startIndex = (page - 1) * pageSize;
            const endIndex = startIndex + pageSize;
            const paginatedData = result.slice(startIndex, endIndex);

            return new HttpResponse({
              status: 200,
              body: {
                data: paginatedData,
                pagination: {
                  page,
                  pageSize,
                  total: result.length,
                  totalPages: Math.ceil(result.length / pageSize)
                },
                success: true
              }
            });
          }

          return new HttpResponse({
            status: 200,
            body: { data: result, success: true }
          });
        }),
        delay(500) // Simulate network delay
      );

    case 'POST':
      return of(new HttpResponse({
        status: 201,
        body: { 
          data: { ...body, id: Math.floor(Math.random() * 10000) }, 
          success: true,
          message: 'Resource created successfully'
        }
      })).pipe(delay(500));

    case 'PUT':
    case 'PATCH':
      return of(new HttpResponse({
        status: 200,
        body: { 
          data: { ...body, id }, 
          success: true,
          message: 'Resource updated successfully'
        }
      })).pipe(delay(500));

    case 'DELETE':
      return of(new HttpResponse({
        status: 200,
        body: { 
          success: true,
          message: 'Resource deleted successfully'
        }
      })).pipe(delay(500));

    default:
      return throwError(() => new Error('Method not allowed'));
  }
}