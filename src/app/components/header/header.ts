import { Component } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { AuthService } from '../../service/auth.service';
@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  constructor(public authService: AuthService,
    private router: Router
  ){}

  async onLogout(): Promise<void>{
    try{
      await this.authService.logout();
      await this.router.navigate(['/']);
    } catch(error){
      console.error('Logout failed', error);
    }
  }
}
