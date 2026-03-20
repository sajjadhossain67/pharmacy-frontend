import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { ToastrService } from 'ngx-toastr';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const toastr = inject(ToastrService);

  return next(req).pipe(
    catchError((err: HttpErrorResponse) => {
      if (err.status === 401) {
        router.navigate(['/login']);
        toastr.warning('Session expired. Please log in again.');
      } else if (err.status === 403) {
        toastr.error('You do not have permission to perform this action.');
      } else if (err.status === 0) {
        toastr.error('Network error. Check your connection.');
      } else if (err.status >= 500) {
        toastr.error('Server error. Please try again later.');
      }
      return throwError(() => err);
    })
  );
};
