import { Injectable, signal, computed } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItems = signal<any[]>([]);

  // Automatically calculates total count by adding up all quantities for the navbar
  cartCount = computed(() => 
    this.cartItems().reduce((total, item) => total + item.quantity, 0)
  );

  addToCart(product: any) {
    this.cartItems.update(items => {
      const existingItem = items.find(i => i.name === product.name);
      if (existingItem) {
        return items.map(i => 
          i.name === product.name ? { ...i, quantity: i.quantity + 1 } : i
        );
      } else {
        return [...items, { ...product, quantity: 1 }];
      }
    });
  }

  // Handles both + and - button clicks
  updateQuantity(productName: string, change: number) {
    this.cartItems.update(items => {
      return items.map(item => {
        if (item.name === productName) {
          const newQuantity = item.quantity + change;
          return { ...item, quantity: newQuantity > 0 ? newQuantity : 1 };
        }
        return item;
      });
    });
  }

  getItems() {
    return this.cartItems();
  }

  removeFromCart(productName: string) {
    this.cartItems.update(items => items.filter(i => i.name !== productName));
  }
}