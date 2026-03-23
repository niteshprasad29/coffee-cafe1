import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../cart.service';
import { RouterModule, Router } from '@angular/router'; // Added Router here

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class CartComponent implements OnInit {
  private cartService = inject(CartService);
  private router = inject(Router); // Injecting the router
  
  cartItems: any[] = [];

  ngOnInit() {
    this.refreshCart();
  }

  refreshCart() {
    this.cartItems = this.cartService.getItems();
  }

  changeQuantity(name: string, delta: number) {
    this.cartService.updateQuantity(name, delta);
    this.refreshCart();
  }

  removeItem(name: string) {
    this.cartService.removeFromCart(name);
    this.refreshCart();
  }

  getTotalPrice() {
    return this.cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  }

  // The function that triggers when you click "Place Order Now"
  onPlaceOrder() {
    this.router.navigate(['/payment']);
  }
}