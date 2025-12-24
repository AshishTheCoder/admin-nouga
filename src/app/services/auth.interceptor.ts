import { HttpEvent, HttpHeaders, HttpErrorResponse, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { Injectable } from "@angular/core"
import { environment } from '../../environments/environment';
import { catchError } from 'rxjs/operators';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
// import { finalize } from "rxjs/operators";
// import { LoaderService } from './loader.service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
    constructor(public toasterService: ToastrService, public router: Router) { }
    intercept(req: HttpRequest<any>, next: HttpHandler, ): Observable<HttpEvent<any>> {

        let token = localStorage.getItem('nouga_token') ? JSON.parse(localStorage.getItem('nouga_token')) : '';
        if (!token) token = '';

        let url = environment.baseUrl;
        url += req.url;

        req.headers.append('access_token', token);

        const copiedReq = req.clone({
            headers: new HttpHeaders({
                'access_token': token
            }),
            url: url,
        });
        debugger
        return next.handle(copiedReq).pipe(
            catchError((error: HttpErrorResponse) => {
                if (error.status == 401 ) {
                    // || error.status == 500
                    // this.toasterService.error('Token has been expired.');
                    // window.localStorage.removeItem('drSellerData');
                    this.router.navigate(['/login']);
                }
                return throwError(error);
            })
        )
    }
}