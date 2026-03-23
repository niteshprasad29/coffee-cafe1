import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class ContactComponent {
  isSending = false;

  sendMessage() {
    this.isSending = true;
    
    // Simulate a network delay for the "Dynamic" feel
    setTimeout(() => {
      alert("Success! Your message is brewing with our team. ☕");
      this.isSending = false;
    }, 1500);
  }
}