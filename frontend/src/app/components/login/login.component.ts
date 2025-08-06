import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {

  cupcakeSVG = '/assets/desert.svg';


  formData : any = {};
  message : string = "";

  constructor(private authService: AuthService,private router:Router){

  }

  login(){
    this.authService.login(this.formData).subscribe({
      next : (data) => {
        this.authService.saveToken(data);
        console.log("logged in!");
        this.router.navigate(['/home']);
      },
      error : (err) =>{
        console.log(err);
        this.message = "wrong credentials"
      }

    })
  }
}
