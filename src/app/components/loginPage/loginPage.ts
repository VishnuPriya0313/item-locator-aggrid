import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../service/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login-page',
  imports: [FormsModule],
  templateUrl: './loginPage.html',
  styleUrl: './loginPage.css',
})
export class LoginPage {
  email: string = '';
  password: string = '';
  message = signal('');

  constructor(private authService: AuthService,
    private router: Router
  ){}

  async onLogin(): Promise<void>{
    this.message.set('');
    try{
      const result = await this.authService.login(
        this.email,
        this.password
      );
      console.log(`Login success for ${result.user.email}`);
      await this.router.navigate(['/']);
    }
    catch(error){
      this.message.set(
        'Login failed. check your credentials.'
      );
      console.error('Login failed: ', error);
    }
  }
}
