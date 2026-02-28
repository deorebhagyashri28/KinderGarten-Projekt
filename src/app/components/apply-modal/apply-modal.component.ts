import { Component, Input, Output, EventEmitter, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Kita } from '../../models/kita.model';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-apply-modal',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="modal-overlay" (click)="onClose()">
      <div class="modal-content" (click)="$event.stopPropagation()">
        <button class="close-btn" (click)="onClose()">×</button>
        
        <div class="modal-header">
          <h2>Platz Beantragen</h2>
          <p>bei {{ kita.name }}</p>
        </div>

        @if (successMessage()) {
          <div class="alert alert-success">
            <div class="success-icon">✓</div>
            <div>
              <strong>Vielen Dank!</strong>
              <p>{{ successMessage() }}</p>
            </div>
          </div>
        } @else {
          <form (ngSubmit)="onSubmit()">
            <div class="form-group">
              <label for="parentName">Name des Erziehungsberechtigten *</label>
              <input 
                type="text" 
                id="parentName" 
                name="parentName" 
                [(ngModel)]="formData.parentName"
                required>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label for="email">E-Mail *</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  [(ngModel)]="formData.email"
                  required>
              </div>

              <div class="form-group">
                <label for="phone">Telefon *</label>
                <input 
                  type="tel" 
                  id="phone" 
                  name="phone" 
                  [(ngModel)]="formData.phone"
                  required>
              </div>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label for="childName">Kindername *</label>
                <input 
                  type="text" 
                  id="childName" 
                  name="childName" 
                  [(ngModel)]="formData.childName"
                  required>
              </div>

              <div class="form-group">
                <label for="childBirthDate">Geburtsdatum des Kindes *</label>
                <input 
                  type="date" 
                  id="childBirthDate" 
                  name="childBirthDate" 
                  [(ngModel)]="formData.childBirthDate"
                  required>
              </div>
            </div>

            <div class="form-group">
              <label for="type">Betreuungsart *</label>
              <select 
                id="type" 
                name="type" 
                [(ngModel)]="formData.type"
                required>
                <option value="">Bitte wählen...</option>
                <option value="krippe">Krippe (0-3 Jahre)</option>
                <option value="kindergarten">Kindergarten (3-6 Jahre)</option>
              </select>
            </div>

            <div class="form-group">
              <label for="preferredStartDate">Gewünschter Starttermin *</label>
              <input 
                type="date" 
                id="preferredStartDate" 
                name="preferredStartDate" 
                [(ngModel)]="formData.preferredStartDate"
                required>
            </div>

            <div class="form-group">
              <label for="specialNeeds">Besondere Bedürfnisse (optional)</label>
              <textarea 
                id="specialNeeds" 
                name="specialNeeds" 
                [(ngModel)]="formData.specialNeeds"
                rows="3"
                placeholder="z.B. Allergien, Unverträglichkeiten"></textarea>
            </div>

            <div class="modal-actions">
              <button 
                type="button" 
                class="btn btn-outline"
                (click)="onClose()">
                Abbrechen
              </button>
              <button 
                type="submit" 
                class="btn btn-primary"
                [disabled]="isLoading()">
                @if (isLoading()) {
                  <span class="loading-spinner"></span>
                } @else {
                  Absenden
                }
              </button>
            </div>
          </form>
        }
      </div>
    </div>
  `,
  styles: [`
    .modal-overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.6);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
      padding: 20px;
      animation: fadeIn 0.3s ease;
    }

    .modal-content {
      background: white;
      border-radius: var(--border-radius);
      padding: 32px;
      max-width: 550px;
      width: 100%;
      max-height: 90vh;
      overflow-y: auto;
      position: relative;
      animation: slideUp 0.3s ease;
    }

    @keyframes slideUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .close-btn {
      position: absolute;
      top: 16px;
      right: 16px;
      background: none;
      border: none;
      font-size: 28px;
      color: var(--text-secondary);
      cursor: pointer;
      width: 36px;
      height: 36px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 50%;
      transition: var(--transition);
    }

    .close-btn:hover {
      background: var(--background);
      color: var(--text-primary);
    }

    .modal-header {
      text-align: center;
      margin-bottom: 24px;
    }

    .modal-header h2 {
      color: var(--primary);
      margin-bottom: 4px;
    }

    .modal-header p {
      color: var(--text-secondary);
      font-size: 0.95rem;
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
    }

    .modal-actions {
      display: flex;
      gap: 12px;
      margin-top: 24px;
    }

    .modal-actions .btn {
      flex: 1;
      padding: 14px;
    }

    .alert {
      padding: 20px;
      border-radius: 12px;
      display: flex;
      align-items: flex-start;
      gap: 16px;
    }

    .alert-success {
      background: #E8F5E9;
      border: 2px solid #4CAF50;
    }

    .success-icon {
      width: 40px;
      height: 40px;
      background: #4CAF50;
      color: white;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 20px;
      font-weight: bold;
      flex-shrink: 0;
    }

    .alert p {
      margin: 0;
      color: #2E7D32;
    }

    .loading-spinner {
      display: inline-block;
      width: 16px;
      height: 16px;
      border: 2px solid rgba(255,255,255,0.3);
      border-radius: 50%;
      border-top-color: white;
      animation: spin 1s linear infinite;
      margin-right: 8px;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    @media (max-width: 768px) {
      .form-row {
        grid-template-columns: 1fr;
      }

      .modal-actions {
        flex-direction: column;
      }
    }
  `]
})
export class ApplyModalComponent {
  @Input() kita!: Kita;
  @Output() close = new EventEmitter<void>();
  @Output() submitted = new EventEmitter<string>();

  isLoading = signal(false);
  successMessage = signal('');

  formData = {
    parentName: '',
    email: '',
    phone: '',
    childName: '',
    childBirthDate: '',
    type: '',
    preferredStartDate: '',
    specialNeeds: ''
  };

  constructor(private authService: AuthService) {}

  onClose(): void {
    this.close.emit();
  }

  onSubmit(): void {
    this.isLoading.set(true);

    setTimeout(() => {
      const result = this.authService.applyForPlace({
        parentName: this.formData.parentName,
        email: this.formData.email,
        phone: this.formData.phone,
        childName: this.formData.childName,
        childBirthDate: this.formData.childBirthDate,
        kitaId: this.kita.id,
        kitaName: this.kita.name,
        type: this.formData.type as 'krippe' | 'kindergarten',
        preferredStartDate: this.formData.preferredStartDate,
        specialNeeds: this.formData.specialNeeds
      });

      this.successMessage.set(result.message);
      this.isLoading.set(false);
      
      setTimeout(() => {
        this.submitted.emit(result.message);
      }, 2000);
    }, 1000);
  }
}
