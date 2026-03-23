import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../auth.service'; // 1. Import the security service

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  // 2. Inject the services using the modern 'inject' way
  private authService = inject(AuthService);
  private router = inject(Router);

  loginData = { email: '', password: '' };
  isSubmitted = false;

  onSubmit() {
    this.isSubmitted = true;

    // Check if the user entered email and password
    if (this.loginData.email && this.loginData.password) {
      
      // 3. CRITICAL: Tell the AuthService the user is logged in
      // This "opens the door" in the authGuard
      this.authService.login();

      alert(`Welcome back, ${this.loginData.email}! Login Successful.`);
      
      // 4. Navigate to the home page
      this.router.navigate(['/home']); 
    }
  }

  loginWithGoogle() {
    alert("Redirecting to Google Sign-In...");
    // When you implement Google, you would also call authService.login() here
    this.authService.login();
    this.router.navigate(['/home']);
  }
}