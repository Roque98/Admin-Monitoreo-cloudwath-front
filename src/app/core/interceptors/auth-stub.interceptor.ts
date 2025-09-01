import { HttpInterceptorFn } from '@angular/common/http';
import { environment } from '../../../environments/environment';

export const authStubInterceptor: HttpInterceptorFn = (req, next) => {
  if (environment.useAuthStub && req.url.includes('/api/')) {
    const authReq = req.clone({
      setHeaders: {
        'x-api-key': 'stub-api-key-for-development',
        'Authorization': 'Bearer stub-token'
      }
    });
    return next(authReq);
  }
  
  return next(req);
};