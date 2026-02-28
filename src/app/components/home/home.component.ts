import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { KITAS } from '../../models/kita.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="home-page">
      <!-- Hero Section -->
      <section class="hero">
        <div class="hero-content">
          <h1>Willkommen bei Kita Poing</h1>
          <p>Ihre Kinder sind uns wichtig - finden Sie den perfecten Kindergarten oder Krippe in Poing</p>
          <div class="hero-buttons">
            <a routerLink="/registration" class="btn btn-primary">Jetzt Registrieren</a>
            <a routerLink="/places" class="btn btn-secondary">Plätze Ansehen</a>
          </div>
        </div>
        <div class="hero-decoration">
          <div class="cloud cloud-1"></div>
          <div class="cloud cloud-2"></div>
          <div class="sun"></div>
        </div>
      </section>

      <!-- Services Section -->
      <section class="services">
        <div class="container">
          <h2>Unsere Betreuungsangebote</h2>
          <div class="services-grid">
            <div class="service-card">
              <div class="service-icon">👶</div>
              <h3>Krippe</h3>
              <p>Für Kinder von 0-3 Jahren bieten wir liebevolle Betreuung in unserer Krippe.</p>
            </div>
            <div class="service-card">
              <div class="service-icon">🎈</div>
              <h3>Kindergarten</h3>
              <p>Für Kinder von 3-6 Jahren bereiten wir spielerisch auf die Schule vor.</p>
            </div>
            <div class="service-card">
              <div class="service-icon">📚</div>
              <h3>Hort</h3>
              <p>Schulkinder werden bei uns nach dem Unterricht betreut.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Kitas Section -->
      <section class="kitas-section">
        <div class="container">
          <h2>Unsere Kindergärten in Poing</h2>
          <p>Entdecken Sie unsere 5 Kindergärten in Poing</p>
          <div class="kitas-grid">
            @for (kita of kitas; track kita.id) {
              <div class="kita-card">
                <div class="kita-image">
                  <img [src]="kita.imageUrl" [alt]="kita.name">
                </div>
                <div class="kita-content">
                  <h3>{{ kita.name }}</h3>
                  <p class="kita-address">📍 {{ kita.address }}</p>
                  <div class="kita-places">
                    <span class="place-badge krippe">Krippe: {{ kita.krippePlaces }} Plätze</span>
<span class="place-badge kindergarten">Kita: {{ kita.kindergartenPlaces }} Plätze</span>
                  </div>
                </div>
              </div>
            }
          </div>
          <div class="center-button">
            <a routerLink="/places" class="btn btn-outline">Alle Plätze Anzeigen</a>
          </div>
        </div>
      </section>

      <!-- CTA Section -->
      <section class="cta-section">
        <div class="container">
          <h2>Noch Fragen?</h2>
          <p>Unser Team steht Ihnen gerne zur Verfügung</p>
          <a routerLink="/contact" class="btn btn-primary">Kontaktieren Sie Uns</a>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .home-page {
      animation: fadeIn 0.5s ease;
    }

    .hero {
      background: linear-gradient(135deg, #18c0b8 0%, #4CAF50 100%);
      padding: 80px 20px;
      text-align: center;
      position: relative;
      overflow: hidden;
      min-height: 500px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .hero-content {
      position: relative;
      z-index: 10;
      max-width: 800px;
    }

    .hero h1 {
      color: white;
      font-size: 3rem;
      margin-bottom: 20px;
      animation: slideIn 0.6s ease;
    }

    .hero p {
      color: rgba(255,255,255,0.9);
      font-size: 1.25rem;
      margin-bottom: 30px;
      animation: slideIn 0.7s ease;
    }

    .hero-buttons {
      display: flex;
      gap: 20px;
      justify-content: center;
      flex-wrap: wrap;
      animation: slideIn 0.8s ease;
    }

    .hero-buttons .btn-primary {
      background: white;
      color: var(--primary);
    }

    .hero-buttons .btn-primary:hover {
      background: #f5f5f5;
      transform: scale(1.05);
    }

    .hero-buttons .btn-secondary {
      background: var(--secondary);
      color: white;
    }

    .hero-decoration {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      pointer-events: none;
    }

    .sun {
      position: absolute;
      top: -50px;
      right: -50px;
      width: 200px;
      height: 200px;
      background: radial-gradient(circle, rgba(255,255,200,0.8) 0%, rgba(255,255,0,0.3) 70%);
      border-radius: 50%;
      animation: float 6s ease-in-out infinite;
    }

    .cloud {
      position: absolute;
      background: white;
      border-radius: 50px;
      animation: float 8s ease-in-out infinite;
    }

    .cloud-1 {
      width: 120px;
      height: 40px;
      top: 20%;
      left: 10%;
    }

    .cloud-2 {
      width: 100px;
      height: 35px;
      top: 30%;
      right: 15%;
      animation-delay: -3s;
    }

    @keyframes float {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-20px); }
    }

    .services {
      padding: 80px 20px;
      background: white;
    }

    .services h2 {
      text-align: center;
      margin-bottom: 50px;
    }

    .services-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 30px;
    }

    .service-card {
      text-align: center;
      padding: 40px 30px;
      background: var(--background);
      border-radius: var(--border-radius);
      transition: var(--transition);
    }

    .service-card:hover {
      transform: translateY(-8px);
      box-shadow: var(--shadow-hover);
    }

    .service-icon {
      font-size: 4rem;
      margin-bottom: 20px;
    }

    .kitas-section {
      padding: 80px 20px;
      background: var(--background);
    }

    .kitas-section h2 {
      text-align: center;
      margin-bottom: 10px;
    }

    .kitas-section > .container > p {
      text-align: center;
      margin-bottom: 50px;
    }

    .kitas-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 30px;
    }

    .kita-card {
      background: white;
      border-radius: var(--border-radius);
      overflow: hidden;
      box-shadow: var(--shadow);
      transition: var(--transition);
    }

    .kita-card:hover {
      transform: translateY(-8px);
      box-shadow: var(--shadow-hover);
    }

    .kita-image {
      height: 180px;
      overflow: hidden;
    }

    .kita-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .kita-content {
      padding: 20px;
    }

    .kita-content h3 {
      margin-bottom: 10px;
      color: var(--primary);
    }

    .kita-address {
      font-size: 0.9rem;
      margin-bottom: 15px;
    }

    .kita-places {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
    }

    .place-badge {
      padding: 6px 12px;
      border-radius: 20px;
      font-size: 0.85rem;
      font-weight: 600;
    }

    .place-badge.krippe {
      background: #E3F2FD;
      color: #1565C0;
    }

    .place-badge.kindergarten {
      background: #E8F5E9;
      color: #2E7D32;
    }

    .center-button {
      text-align: center;
      margin-top: 40px;
    }

    .cta-section {
      padding: 80px 20px;
      background: linear-gradient(135deg, var(--secondary) 0%, var(--secondary-dark) 100%);
      text-align: center;
    }

    .cta-section h2 {
      color: white;
      margin-bottom: 10px;
    }

    .cta-section p {
      color: rgba(255,255,255,0.9);
      margin-bottom: 30px;
    }

    .cta-section .btn-primary {
      background: white;
      color: var(--secondary);
    }

    @media (max-width: 768px) {
      .hero h1 {
        font-size: 2rem;
      }

      .hero p {
        font-size: 1rem;
      }

      .services, .kitas-section, .cta-section {
        padding: 50px 20px;
      }
    }
  `]
})
export class HomeComponent {
  kitas = KITAS.slice(0, 3);
}
