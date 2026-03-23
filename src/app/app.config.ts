import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
// Removed provideClientHydration as it's causing the "Zone" conflict

// Firebase imports
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getAuth, provideAuth } from '@angular/fire/auth';

const firebaseConfig = {
  //apiKey: "AIzaSyD8HI2Blug49qNUsXQ6qVw08BTWtCrwbrs",
  apiKey: "AIzaSyD8HI2B1uG49qNUsXQ6qVwO8BTWtCrwbrs"  ,       

  authDomain: "coffee-cafe-b9a2a.firebaseapp.com",
  projectId: "coffee-cafe-b9a2a",
  storageBucket: "coffee-cafe-b9a2a.firebasestorage.app",
  messagingSenderId: "583478635850",
  appId: "1:583478635850:web:888e2848133bbeaf8525b3"
};

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    // 1. We removed provideClientHydration() from here to stop the white screen crash
    
    // 2. Connect your app to Firebase
    provideFirebaseApp(() => initializeApp(firebaseConfig)),
    
    // 3. Turn on the Login/Sign-up features
    provideAuth(() => getAuth())
  ]
};