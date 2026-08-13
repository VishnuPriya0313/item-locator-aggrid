import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../service/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register-page',
  imports: [FormsModule],
  templateUrl: './registerPage.html',
  styleUrl: './registerPage.css',
})
export class RegisterPage {
  email: string = '';
  password: string = '';
  message = signal('');

  constructor(private authService: AuthService,
    private router: Router
  ){}

  async onRegister(): Promise<void>{
    this.message.set('');
    try{
      const result = await this.authService.register(
        this.email,
        this.password
      );
      console.log(`Registration success for ${result.user.email}`);
      await this.router.navigate(['/']);
    }
    catch(error){
      this.message.set(
        'Registration failed. The email may already exist or the password may be too short.'
      );
      console.error('Registration failed: ', error);
    }
  }
}
