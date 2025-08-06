import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss'
})
export class ProfileComponent {

  profileMessage : string = "";

  constructor(private authService: AuthService){

  }

  ngOnInit(){

    
    this.authService.profile().subscribe({
      next : (data) => {
        this.profileMessage = data.message;
      }
    })
  }

  logOut(){
    this.authService.logout();
  }

}
