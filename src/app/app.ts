import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="app-container">
      <header class="header">
        <div class="container header-content">
          <a routerLink="/" class="logo">
            <span class="logo-icon">🏫</span>
            <span class="logo-text">Kita Poing</span>
          </a>
          
          <button class="mobile-menu-btn" (click)="toggleMobileMenu()">
            <span class="hamburger"></span>
          </button>

          <nav class="nav" [class.active]="mobileMenuOpen">
            <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">Startseite</a>
            <a routerLink="/places" routerLinkActive="active">Plätze</a>
            <a routerLink="/positions" routerLinkActive="active">Stellen</a>
            <a routerLink="/contact" routerLinkActive="active">Kontakt</a>
            <a routerLink="/login" routerLinkActive="active" class="btn btn-primary">Anmelden</a>
          </nav>
        </div>
      </header>

      <main class="main-content">
        <router-outlet></router-outlet>
      </main>

      <footer class="footer">
        <div class="container">
          <div class="footer-content">
            <div class="footer-section">
              <h3>Kita Poing</h3>
              <p>Ihr Partner für Kinderbetreuung in Poing</p>
            </div>
            <div class="footer-section">
              <h4>Links</h4>
              <a routerLink="/places">Verfügbare Plätze</a>
              <a routerLink="/positions">Offene Stellen</a>
              <a routerLink="/contact">Kontakt</a>
            </div>
            <div class="footer-section">
              <h4>Kontakt</h4>
              <p>📍 Marktplatz 1, 85586 Poing</p>
              <p>📞 +49 8121 123456</p>
              <p>✉️ info&#64;kita-poing.de</p>
            </div>
          </div>
          <div class="footer-bottom">
            <p>&copy; 2024 Kita Poing. Alle Rechte vorbehalten.</p>
          </div>
        </div>
      </footer>
    </div>
  `,
  styles: [`
    .app-container {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
    }

    .header {
      background: white;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
      position: sticky;
      top: 0;
      z-index: 100;
    }

    .header-content {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 16px 20px;
    }

    .logo {
      display: flex;
      align-items: center;
      gap: 10px;
      text-decoration: none;
    }

    .logo-icon {
      font-size: 2rem;
    }

    .logo-text {
      font-size: 1.5rem;
      font-weight: 700;
      color: var(--primary);
    }

    .nav {
      display: flex;
      align-items: center;
      gap: 24px;
    }

    .nav a {
      color: var(--text-primary);
      font-weight: 500;
      padding: 8px 12px;
      border-radius: 8px;
      transition: var(--transition);
    }

    .nav a:hover, .nav a.active {
      color: var(--primary);
      background: rgba(46, 125, 50, 0.1);
    }

    .nav .btn {
      padding: 10px 20px;
    }

    .mobile-menu-btn {
      display: none;
      background: none;
      border: none;
      padding: 8px;
    }

    .hamburger {
      display: block;
      width: 24px;
      height: 2px;
      background: var(--text-primary);
      position: relative;
    }

    .hamburger::before, .hamburger::after {
      content: '';
      position: absolute;
      width: 24px;
      height: 2px;
      background: var(--text-primary);
      left: 0;
    }

    .hamburger::before { top: -8px; }
    .hamburger::after { bottom: -8px; }

    .main-content {
      flex: 1;
    }

    .footer {
      background: #05863b;
      color: white;
      padding: 60px 20px 20px;
      margin-top: auto;
    }

    .footer-content {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 40px;
      margin-bottom: 40px;
    }

    .footer-section h3 {
      color: white;
      margin-bottom: 12px;
    }

    .footer-section h4 {
      color: var(--secondary);
      margin-bottom: 16px;
      font-size: 1.1rem;
    }

    .footer-section p, .footer-section a {
      color: rgba(255,255,255,0.8);
      font-size: 0.95rem;
      margin-bottom: 8px;
      display: block;
    }

    .footer-section a:hover {
      color: white;
    }

    .footer-bottom {
      text-align: center;
      padding-top: 20px;
      border-top: 1px solid rgba(255,255,255,0.2);
    }

    .footer-bottom p {
      color: rgba(255,255,255,0.6);
      font-size: 0.9rem;
    }

    @media (max-width: 768px) {
      .mobile-menu-btn {
        display: block;
      }

      .nav {
        position: fixed;
        top: 70px;
        left: 0;
        right: 0;
        background: white;
        flex-direction: column;
        padding: 20px;
        gap: 12px;
        box-shadow: 0 4px 10px rgba(0,0,0,0.1);
        transform: translateY(-150%);
        transition: var(--transition);
      }

      .nav.active {
        transform: translateY(0);
      }

      .logo-text {
        font-size: 1.2rem;
      }
    }
  `]
})
export class App {
  mobileMenuOpen = false;

  toggleMobileMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }
}
