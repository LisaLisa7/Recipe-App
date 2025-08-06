import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {

  formData : any = {};
  message : string = "";

  constructor(private authService: AuthService,private router:Router){
  
    }
  
  register(){

    if(this.formData.username && this.formData.password)
    {
      this.authService.register(this.formData).subscribe({
        next : (data) => {

          this.message = "User created!";
          console.log("logged in!");
        },
        error : (err) =>{
          console.log(err);
          this.message = err.error.error;
        }

      })
    }
    else
    {
      this.message = 'Please fill all the fields';
    }
    
  }

}
