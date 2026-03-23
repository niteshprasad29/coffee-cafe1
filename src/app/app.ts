import { Component, signal, inject } from '@angular/core'; // Added inject
import { RouterModule } from '@angular/router';
import { CartService } from './cart.service'; // Added this import

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  // 1. Inject the service
  private cartService = inject(CartService);
  
  // 2. Link the cartCount from the service to the component
  // Using a signal/computed value makes the UI update instantly
  cartCount = this.cartService.cartCount; 

  protected readonly title = signal('coffee-cafe');
}