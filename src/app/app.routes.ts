import { Routes } from '@angular/router';
import { authGuard } from './auth.guard'; // 1. Import the security guard

export const routes: Routes = [
  // --- Restricted Pages (Require Login) ---
  { 
    path: 'home', 
    loadComponent: () => import('./home/home').then(m => m.HomeComponent),
    canActivate: [authGuard] 
  },
  { 
    path: 'menu', 
    loadComponent: () => import('./menu/menu').then(m => m.MenuComponent),
    canActivate: [authGuard] 
  },
  { 
    path: 'cart', 
    loadComponent: () => import('./cart/cart').then(m => m.CartComponent),
    canActivate: [authGuard] 
  },
  { 
    path: 'payment', 
    loadComponent: () => import('./payment/payment').then(m => m.PaymentComponent),
    canActivate: [authGuard] 
  },

  // --- Public Pages (Anyone can see) ---
  { 
    path: 'login', 
    loadComponent: () => import('./login/login').then(m => m.LoginComponent) 
  },
  { 
    path: 'signup', 
    loadComponent: () => import('./signup/signup').then(m => m.SignupComponent) 
  },
  { 
    path: 'contact', 
    loadComponent: () => import('./contact/contact').then(m => m.ContactComponent) 
  },

  // --- Redirects ---
  { path: '', redirectTo: 'signup', pathMatch: 'full' },
  { path: '**', redirectTo: 'signup' } // Redirects any unknown URL to signup
];