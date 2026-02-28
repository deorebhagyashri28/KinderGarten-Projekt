import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { POSITIONS } from '../../models/position.model';

@Component({
  selector: 'app-positions',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="positions-page">
      <div class="container">
        <div class="page-header">
          <h1>Offene Stellen</h1>
          <p>Werden Sie Teil unseres Teams - Wir freuen uns auf Ihre Bewerbung!</p>
        </div>

        <div class="positions-grid">
          @for (position of positions; track position.id) {
            <div class="position-card">
              <div class="position-header">
                <span class="position-type" [class]="position.type">
                  @switch (position.type) {
                    @case ('full-time') { Vollzeit }
                    @case ('part-time') { Teilzeit }
                    @case ('internship') { Praktikum }
                  }
                </span>
                <span class="position-date">Veröffentlicht: {{ position.postedDate }}</span>
              </div>
              
              <h3>{{ position.title }}</h3>
              <p class="position-location">📍 {{ position.location }}</p>
              <p class="position-description">{{ position.description }}</p>
              
              <div class="position-requirements">
                <h4>Anforderungen:</h4>
                <ul>
                  @for (req of position.requirements; track req) {
                    <li>{{ req }}</li>
                  }
                </ul>
              </div>
              
              <button class="btn btn-primary">Jetzt Bewerben</button>
            </div>
          }
        </div>

        <div class="cta-section">
          <h2>Sie haben noch Fragen?</h2>
          <p>Kontaktieren Sie uns direkt für weitere Informationen zu offenen Stellen.</p>
          <a routerLink="/contact" class="btn btn-outline">Kontakt</a>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .positions-page {
      padding: 60px 20px;
      min-height: calc(100vh - 80px);
      background: var(--background);
    }

    .page-header {
      text-align: center;
      margin-bottom: 50px;
    }

    .page-header h1 {
      color: var(--primary);
      margin-bottom: 10px;
    }

    .positions-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
      gap: 30px;
      max-width: 1200px;
      margin: 0 auto;
    }

    .position-card {
      background: white;
      border-radius: var(--border-radius);
      padding: 28px;
      box-shadow: var(--shadow);
      transition: var(--transition);
    }

    .position-card:hover {
      transform: translateY(-6px);
      box-shadow: var(--shadow-hover);
    }

    .position-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 16px;
    }

    .position-type {
      padding: 6px 14px;
      border-radius: 20px;
      font-size: 0.85rem;
      font-weight: 600;
    }

    .position-type.full-time {
      background: #E3F2FD;
      color: #1565C0;
    }

    .position-type.part-time {
      background: #FFF3E0;
      color: #E65100;
    }

    .position-type.internship {
      background: #F3E5F5;
      color: #7B1FA2;
    }

    .position-date {
      font-size: 0.85rem;
      color: var(--text-secondary);
    }

    .position-card h3 {
      color: var(--primary);
      margin-bottom: 8px;
    }

    .position-location {
      font-size: 0.95rem;
      color: var(--text-secondary);
      margin-bottom: 12px;
    }

    .position-description {
      font-size: 0.95rem;
      margin-bottom: 16px;
      line-height: 1.5;
    }

    .position-requirements {
      margin-bottom: 20px;
    }

    .position-requirements h4 {
      font-size: 0.95rem;
      margin-bottom: 8px;
      color: var(--text-primary);
    }

    .position-requirements ul {
      list-style: none;
      padding-left: 0;
    }

    .position-requirements li {
      font-size: 0.9rem;
      color: var(--text-secondary);
      margin-bottom: 6px;
      padding-left: 20px;
      position: relative;
    }

    .position-requirements li::before {
      content: "✓";
      position: absolute;
      left: 0;
      color: var(--success);
      font-weight: bold;
    }

    .cta-section {
      text-align: center;
      margin-top: 60px;
      padding: 40px;
      background: white;
      border-radius: var(--border-radius);
      box-shadow: var(--shadow);
      max-width: 600px;
      margin-left: auto;
      margin-right: auto;
    }

    .cta-section h2 {
      margin-bottom: 10px;
    }

    .cta-section p {
      margin-bottom: 20px;
    }

    @media (max-width: 768px) {
      .positions-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class PositionsComponent {
  positions = POSITIONS;
}
