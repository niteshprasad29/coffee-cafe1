import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './payment.html',
  styleUrl: './payment.css'
})
export class PaymentComponent {
  private router = inject(Router);

  selectedMethod: string | null = null;
  showCardForm: boolean = false;
  showUPIForm: boolean = false;

  upiId: string = '';
  cardData = { number: '', expiry: '', cvv: '', name: '' };

  selectMethod(method: string) {
    this.selectedMethod = method;
    this.showCardForm = false;
    this.showUPIForm = false;
  }

  goToDetails() {
    if (this.selectedMethod === 'Card') {
      this.showCardForm = true;
    } else if (this.selectedMethod === 'UPI') {
      this.showUPIForm = true;
    }
  }

  goBack() {
    this.showCardForm = false;
    this.showUPIForm = false;
  }

  // Updated function to show which specific method was used
  onConfirmPayment() {
    let finalMethodName = '';

    if (this.showCardForm) {
      finalMethodName = "Card";
    } else if (this.showUPIForm) {
      finalMethodName = "UPI (" + (this.upiId || "QR Code") + ")";
    } else {
      finalMethodName = "Cash";
    }

    alert(`Payment Successful via ${finalMethodName}! Your coffee is being brewed. ☕`);
    this.router.navigate(['/home']);
  }
}