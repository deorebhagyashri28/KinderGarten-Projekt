import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { KITAS, Kita } from '../../models/kita.model';
import { ApplyModalComponent } from '../apply-modal/apply-modal.component';

@Component({
  selector: 'app-places',
  standalone: true,
  imports: [CommonModule, FormsModule, ApplyModalComponent],
  template: `
    <div class="places-page">
      <div class="container">
        <div class="page-header">
          <h1>Verfügbare Plätze in Poing</h1>
          <p>Entdecken Sie freie Plätze in unseren Kindergärten und Krippen</p>
        </div>

        <div class="filter-section">
          <div class="filter-group">
            <label for="filterType">Filter nach Typ:</label>
            <select id="filterType" [(ngModel)]="filterType" (change)="filterKitas()">
              <option value="all">Alle</option>
              <option value="krippe">Krippe</option>
              <option value="kindergarten">Kindergarten</option>
            </select>
          </div>
          <div class="total-places">
            <span>Gesamt verfügbare Plätze: </span>
            <strong>{{ getTotalPlaces() }}</strong>
          </div>
        </div>

        <div class="places-grid">
          @for (kita of filteredKitas; track kita.id) {
            <div class="kita-card">
              <div class="kita-image">
                <img [src]="kita.imageUrl" [alt]="kita.name">
                <div class="kita-badge">Poing</div>
              </div>
              
              <div class="kita-content">
                <h3>{{ kita.name }}</h3>
                <p class="kita-address">📍 {{ kita.address }}</p>
                <p class="kita-description">{{ kita.description }}</p>
                
                <div class="places-info">
                  <div class="place-item">
                    <div class="place-icon">👶</div>
                    <div class="place-details">
                      <span class="place-label">Krippe (0-3 Jahre)</span>
                      <span class="place-count" [class.available]="kita.krippePlaces > 0">
                        {{ kita.krippePlaces }} Plätze
                      </span>
                    </div>
                  </div>
                  
                  <div class="place-item">
                    <div class="place-icon">🎈</div>
                    <div class="place-details">
                      <span class="place-label">Kindergarten (3-6 Jahre)</span>
                      <span class="place-count" [class.available]="kita.kindergartenPlaces > 0">
                        {{ kita.kindergartenPlaces }} Plätze
                      </span>
                    </div>
                  </div>
                </div>

                <div class="kita-actions">
                  <button 
                    class="btn btn-primary"
                    (click)="openApplyModal(kita)">
                    Platz Beantragen
                  </button>
                  <a [href]="'tel:' + kita.phone" class="btn btn-outline">
                    Anrufen
                  </a>
                </div>
              </div>
            </div>
          }
        </div>
      </div>

      @if (showModal()) {
        <app-apply-modal 
          [kita]="selectedKita()!"
          (close)="closeModal()"
          (submitted)="onApplicationSubmitted($event)">
        </app-apply-modal>
      }
    </div>
  `,
  styles: [`
    .places-page {
      padding: 60px 20px;
      min-height: calc(100vh - 80px);
      background: var(--background);
    }

    .page-header {
      text-align: center;
      margin-bottom: 40px;
    }

    .page-header h1 {
      color: var(--primary);
      margin-bottom: 10px;
    }

    .filter-section {
      display: flex;
      justify-content: space-between;
      align-items: center;
      max-width: 800px;
      margin: 0 auto 40px;
      padding: 20px;
      background: white;
      border-radius: var(--border-radius);
      box-shadow: var(--shadow);
    }

    .filter-group {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .filter-group label {
      font-weight: 600;
    }

    .filter-group select {
      padding: 8px 16px;
      border: 2px solid #E0E0E0;
      border-radius: 8px;
      font-size: 1rem;
      font-family: 'Nunito', sans-serif;
    }

    .total-places {
      font-size: 1.1rem;
    }

    .total-places strong {
      color: var(--primary);
      font-size: 1.3rem;
    }

    .places-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(380px, 1fr));
      gap: 30px;
      max-width: 1200px;
      margin: 0 auto;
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
      height: 200px;
      position: relative;
      overflow: hidden;
    }

    .kita-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .kita-badge {
      position: absolute;
      top: 16px;
      right: 16px;
      background: var(--primary);
      color: white;
      padding: 6px 14px;
      border-radius: 20px;
      font-size: 0.85rem;
      font-weight: 600;
    }

    .kita-content {
      padding: 24px;
    }

    .kita-content h3 {
      color: var(--primary);
      margin-bottom: 8px;
    }

    .kita-address {
      font-size: 0.9rem;
      color: var(--text-secondary);
      margin-bottom: 12px;
    }

    .kita-description {
      font-size: 0.95rem;
      margin-bottom: 20px;
      line-height: 1.5;
    }

    .places-info {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
      margin-bottom: 20px;
    }

    .place-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 14px;
      background: var(--background);
      border-radius: 10px;
    }

    .place-icon {
      font-size: 1.8rem;
    }

    .place-details {
      display: flex;
      flex-direction: column;
    }

    .place-label {
      font-size: 0.8rem;
      color: var(--text-secondary);
    }

    .place-count {
      font-weight: 700;
      font-size: 1.1rem;
      color: var(--error);
    }

    .place-count.available {
      color: var(--success);
    }

    .kita-actions {
      display: flex;
      gap: 12px;
    }

    .kita-actions .btn {
      flex: 1;
      padding: 12px;
    }

    @media (max-width: 768px) {
      .filter-section {
        flex-direction: column;
        gap: 16px;
      }

      .places-grid {
        grid-template-columns: 1fr;
      }

      .places-info {
        grid-template-columns: 1fr;
      }

      .kita-actions {
        flex-direction: column;
      }
    }
  `]
})
export class PlacesComponent {
  kitas = KITAS;
  filteredKitas = KITAS;
  filterType = 'all';
  
  showModal = signal(false);
  selectedKita = signal<Kita | null>(null);

  filterKitas(): void {
    if (this.filterType === 'all') {
      this.filteredKitas = this.kitas;
    } else {
      this.filteredKitas = this.kitas;
    }
  }

  getTotalPlaces(): number {
    return this.kitas.reduce((sum, kita) => sum + kita.krippePlaces + kita.kindergartenPlaces, 0);
  }

  openApplyModal(kita: Kita): void {
    this.selectedKita.set(kita);
    this.showModal.set(true);
  }

  closeModal(): void {
    this.showModal.set(false);
    this.selectedKita.set(null);
  }

  onApplicationSubmitted(message: string): void {
    this.showModal.set(false);
    this.selectedKita.set(null);
  }
}
