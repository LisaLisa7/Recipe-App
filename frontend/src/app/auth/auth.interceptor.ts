import { HttpInterceptor,HttpRequest,HttpHandler, HttpEvent } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Observable } from 'rxjs';

@Injectable()
export class AuthInterceptor implements HttpInterceptor{

  constructor(private auth : AuthService){}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {

    //console.log('Interceptin request ',req.url);
    const logged = this.auth.isLoggedIn();
    if(logged){

      const token = this.auth.getToken();

      const cloned = req.clone({
        setHeaders: {Authorization : `Bearer ${token}`}
      });
      return next.handle(cloned);

    }

    //console.log('Interceptin request ',req.url);
    return next.handle(req);
    
  }
}