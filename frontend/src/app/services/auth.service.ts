import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import moment from "moment";
import { Router } from '@angular/router';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = 'http://localhost:3000/api/auth';

  constructor(private http : HttpClient,private router:Router) { }

  register(data : any){
    return this.http.post(this.apiUrl+'/register',data);
  }

  login(data: any){
    return this.http.post(this.apiUrl+"/login",data);
  }

  isLoggedIn(){
    return moment().isBefore(this.getExpiration());
  }

  isLoggedOut(){
    return !this.isLoggedIn();
  }

  saveToken(authResult : any){

    const expiresAt = moment().add(authResult.expiresIn,'second');
    localStorage.setItem('id_token',authResult.idToken);
    localStorage.setItem("expires_at",JSON.stringify(expiresAt.valueOf()));

    //localStorage.getItem('token');
  }

  getExpiration(){
    
    const expiration = localStorage.getItem("expires_at") + "";
    const expiresAt = JSON.parse(expiration);
    return moment(expiresAt);
  }

  getToken(){
    return localStorage.getItem('id_token');
  }

  logout(){
    localStorage.removeItem('id_token');
    localStorage.removeItem("expires_at");
    //console.log("logged out");
    this.router.navigate(['/login']);
  }

  profile():Observable<any>{
    return this.http.get(this.apiUrl+"/profile");
  }

}
