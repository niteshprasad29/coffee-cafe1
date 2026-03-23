import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../cart.service';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './menu.html',
  styleUrls: ['./menu.css']
})
export class MenuComponent {
  // Injecting the service so we can talk to the cart
  private cartService = inject(CartService);

  // This function runs when you click a coffee card
  addToCart(coffee: any) {
    this.cartService.addToCart(coffee);
    alert(coffee.name + " added to your Cart! ☕");
  }

  coffees = [
    { name: 'Espresso', description: 'Strong and bold single shot.', price: 150, image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?q=80&w=600' },
    { name: 'Latte', description: 'Smooth espresso with steamed milk.', price: 220, image: 'https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?q=80&w=600' },
    { name: 'Cappuccino', description: 'Espresso with a thick layer of milk foam.', price: 240, image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?q=80&w=600' },
    { name: 'Mocha', description: 'Chocolate flavored variant of a latte.', price: 280, image: 'https://images.unsplash.com/photo-1605807646983-377bc5a76493?q=80&w=600' },
    { name: 'Americano', description: 'Espresso poured over hot water.', price: 180, image: 'https://images.unsplash.com/photo-1551030173-122aabc4489c?q=80&w=600' },
    { name: 'Macchiato', description: 'Espresso stained with a dash of frothy milk.', price: 200, image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?q=80&w=600' },
    { name: 'Flat White', description: 'Rich espresso with velvety micro-foam.', price: 250, image: 'https://images.unsplash.com/photo-1585494156145-1c60a4fe952b?q=80&w=600' },
    { name: 'Cold Brew', description: 'Slow-steeped cold coffee served over ice.', price: 260, image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?q=80&w=600' }
  ];
}