import { Inject, Injectable, Injector } from '@angular/core';
import {
    HttpInterceptor,
    HttpRequest,
    HttpHandler,
    HttpEvent,
    HttpHeaders,
    HttpErrorResponse
} from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { tap } from 'rxjs/operators';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable()
export class AuthenticationInterceptorService implements HttpInterceptor {

    constructor(
        //private userService: UserService,
        private router: Router,
        private injector: Injector,
        @Inject(MatSnackBar) public snackBar: MatSnackBar) { }

    count: number = 0;

    private handleAuthError(err: HttpErrorResponse): Observable<any> {
        //handle your auth error or rethrow
        if (err.status === 401 || err.status === 403) {
            //navigate /delete cookies or whatever
            this.userDisconnect();
            // if you've caught / handled the error, you don't want to rethrow it unless you also want downstream consumers to have to handle it as well.
            return of(err.message); // or EMPTY may be appropriate here
        }
        return throwError(err);
    }

    userDisconnect() {
        localStorage.setItem("email", "");
        localStorage.setItem("nomeUsuario", "");
        localStorage.setItem("mpManagerToken", "");
        localStorage.setItem("companyActived", "");
        localStorage.setItem("itemsMenu", "");
        this.router.navigate(['/login']);
    }

    intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {

        let token = localStorage.getItem('mpManagerToken');
        if (token) {
            const authReq = req.clone({
                setHeaders: {
                    Authorization: `Bearer ${token}`
                }
            });

            return next.handle(authReq).pipe(tap(() => { },
                (err: any) => {
                    if (err instanceof HttpErrorResponse) {
                        if (err.status === 401 || err.status === 403) {
                            alert('Usuário não possue acesso a este recurso, será desconectado por segurança! Código do erro é: ' + err.status!);
                            this.userDisconnect();
                        } else {
                            alert('Ocorreu algum erro na navegação! Código do erro é: ' + err.status);                          
                        }

                        return;
                    }
                }
            ));
        }

        return next.handle(req).pipe(tap(() => { },
            (err: any) => {
                if (err instanceof HttpErrorResponse) {
                    if (err.status !== 401) {
                        return;
                    }
                    this.userDisconnect();
                }
            }
        ));
    }
}