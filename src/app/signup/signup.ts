import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../auth'; // This brings in your Firebase bridge

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './signup.html',
  styleUrls: ['./signup.css']
})
export class SignupComponent {
  // Keeping your exact data structure!
  signupData = { fullName: '', email: '', password: '' };

  // Inject the authentication service
  private authService = inject(AuthService);

  onSignup() {
    // 1. Check if all fields are filled out
    if (this.signupData.email && this.signupData.password && this.signupData.fullName) {
      
      // 2. Hand the email and password over to Firebase
      this.authService.register(this.signupData.email, this.signupData.password)
        .then((userCredential: any) => {
          // If successful, show your custom welcome message!
          alert(`Welcome to the club, ${this.signupData.fullName}! Your account is created.`);
        })
        .catch((error: any) => {
          // If Firebase rejects it (e.g., password too short, email already used)
          alert('Oops, something went wrong: ' + error.message);
        });

    } else {
      alert('Please fill in all the fields!');
    }
  }
}