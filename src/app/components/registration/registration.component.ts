import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-registration',
  standalone: true,
  imports: [FormsModule, RouterLink],
  template: `
    <div class="registration-page">
      <div class="container">
        <div class="registration-card">
          <div class="registration-header">
            <h1>Registrierung</h1>
            <p>Erstellen Sie ein Konto, um sich für einen Kindergartenplatz zu bewerben</p>
          </div>

          @if (successMessage()) {
            <div class="alert alert-success">
              {{ successMessage() }}
            </div>
          }

          @if (errorMessage()) {
            <div class="alert alert-error">
              {{ errorMessage() }}
            </div>
          }

          <form (ngSubmit)="onSubmit()" #registrationForm="ngForm">
            <div class="form-section">
              <h3>Elterndaten</h3>
              
              <div class="form-row">
                <div class="form-group">
                  <label for="firstName">Vorname *</label>
                  <input 
                    type="text" 
                    id="firstName" 
                    name="firstName" 
                    [(ngModel)]="formData.firstName"
                    required
                    #firstName="ngModel">
                  @if (firstName.invalid && firstName.touched) {
                    <span class="error-message">Vorname ist erforderlich</span>
                  }
                </div>

                <div class="form-group">
                  <label for="lastName">Nachname *</label>
                  <input 
                    type="text" 
                    id="lastName" 
                    name="lastName" 
                    [(ngModel)]="formData.lastName"
                    required
                    #lastName="ngModel">
                  @if (lastName.invalid && lastName.touched) {
                    <span class="error-message">Nachname ist erforderlich</span>
                  }
                </div>
              </div>

              <div class="form-group">
                <label for="email">E-Mail *</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  [(ngModel)]="formData.email"
                  required
                  email
                  #email="ngModel">
                @if (email.invalid && email.touched) {
                  <span class="error-message">Gültige E-Mail ist erforderlich</span>
                }
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label for="phone">Telefon *</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    name="phone" 
                    [(ngModel)]="formData.phone"
                    required
                    #phone="ngModel">
                  @if (phone.invalid && phone.touched) {
                    <span class="error-message">Telefonnummer ist erforderlich</span>
                  }
                </div>

                <div class="form-group">
                  <label for="password">Passwort *</label>
                  <input 
                    type="password" 
                    id="password" 
                    name="password" 
                    [(ngModel)]="formData.password"
                    required
                    minlength="8"
                    #password="ngModel">
                  @if (password.invalid && password.touched) {
                    <span class="error-message">Passwort muss mindestens 8 Zeichen haben</span>
                  }
                </div>
              </div>

              <div class="form-group">
                <label for="address">Adresse *</label>
                <input 
                  type="text" 
                  id="address" 
                  name="address" 
                  [(ngModel)]="formData.address"
                  required
                  #address="ngModel">
                @if (address.invalid && address.touched) {
                  <span class="error-message">Adresse ist erforderlich</span>
                }
              </div>
            </div>

            <div class="form-section">
              <h3>Kinddaten</h3>
              
              <div class="form-row">
                <div class="form-group">
                  <label for="childName">Kindername *</label>
                  <input 
                    type="text" 
                    id="childName" 
                    name="childName" 
                    [(ngModel)]="formData.childName"
                    required
                    #childName="ngModel">
                  @if (childName.invalid && childName.touched) {
                    <span class="error-message">Kindername ist erforderlich</span>
                  }
                </div>

                <div class="form-group">
                  <label for="childBirthDate">Geburtsdatum *</label>
                  <input 
                    type="date" 
                    id="childBirthDate" 
                    name="childBirthDate" 
                    [(ngModel)]="formData.childBirthDate"
                    required
                    #childBirthDate="ngModel">
                  @if (childBirthDate.invalid && childBirthDate.touched) {
                    <span class="error-message">Geburtsdatum ist erforderlich</span>
                  }
                </div>
              </div>

              <div class="form-group">
                <label for="kitaType">Betreuungsart *</label>
                <select 
                  id="kitaType" 
                  name="kitaType" 
                  [(ngModel)]="formData.kitaType"
                  required
                  #kitaType="ngModel">
                  <option value="">Bitte wählen...</option>
                  <option value="krippe">Krippe (0-3 Jahre)</option>
                  <option value="kindergarten">Kindergarten (3-6 Jahre)</option>
                </select>
                @if (kitaType.invalid && kitaType.touched) {
                  <span class="error-message">Bitte wählen Sie eine Betreuungsart</span>
                }
              </div>

              <div class="form-group">
                <label for="kitaPreference">Wunsch-Kita</label>
                <select 
                  id="kitaPreference" 
                  name="kitaPreference" 
                  [(ngModel)]="formData.kitaPreference">
                  <option value="">Keine Präferenz</option>
                  <option value="1">Kita Sonnenschein</option>
                  <option value="2">Kita Regenbogen</option>
                  <option value="3">Kita Waldorf</option>
                  <option value="4">Kita Kleine Strolche</option>
                  <option value="5">Kita Bunte Welt</option>
                </select>
              </div>

              <div class="form-group">
                <label for="specialNeeds">Besondere Bedürfnisse (optional)</label>
                <textarea 
                  id="specialNeeds" 
                  name="specialNeeds" 
                  [(ngModel)]="formData.specialNeeds"
                  rows="3"
                  placeholder="z.B. Allergien, chronische Erkrankungen, Förderbedarf"></textarea>
              </div>
            </div>

            <div class="form-group checkbox-group">
              <input 
                type="checkbox" 
                id="terms" 
                name="terms" 
                [(ngModel)]="formData.acceptTerms"
                required
                #terms="ngModel">
              <label for="terms">Ich akzeptiere die <a href="#">Nutzungsbedingungen</a> und <a href="#">Datenschutzbestimmungen</a> *</label>
            </div>
            @if (terms.invalid && terms.touched) {
              <span class="error-message">Sie müssen den Nutzungsbedingungen zustimmen</span>
            }

            <button 
              type="submit" 
              class="btn btn-primary btn-block"
              [disabled]="registrationForm.invalid || isLoading()">
              @if (isLoading()) {
                <span class="loading-spinner"></span> Registrierung läuft...
              } @else {
                Registrieren
              }
            </button>
          </form>

          <div class="registration-footer">
            <p>Bereits registriert? <a routerLink="/login">Hier einloggen</a></p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .registration-page {
      padding: 60px 20px;
      min-height: calc(100vh - 80px);
      background: linear-gradient(180deg, #E8F5E9 0%, var(--background) 100%);
    }

    .registration-card {
      max-width: 700px;
      margin: 0 auto;
      background: white;
      border-radius: var(--border-radius);
      box-shadow: var(--shadow);
      padding: 40px;
      animation: fadeIn 0.5s ease;
    }

    .registration-header {
      text-align: center;
      margin-bottom: 30px;
    }

    .registration-header h1 {
      color: var(--primary);
      margin-bottom: 10px;
    }

    .registration-header p {
      color: var(--text-secondary);
    }

    .form-section {
      margin-bottom: 30px;
      padding-bottom: 20px;
      border-bottom: 1px solid #E0E0E0;
    }

    .form-section h3 {
      color: var(--primary);
      margin-bottom: 20px;
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
    }

    .checkbox-group {
      display: flex;
      align-items: flex-start;
      gap: 10px;
    }

    .checkbox-group input {
      width: auto;
      margin-top: 4px;
    }

    .checkbox-group label {
      font-weight: 400;
    }

    .checkbox-group a {
      color: var(--primary);
      text-decoration: underline;
    }

    .btn-block {
      width: 100%;
      padding: 16px;
      font-size: 1.1rem;
    }

    .btn-block:disabled {
      opacity: 0.7;
      cursor: not-allowed;
    }

    .registration-footer {
      text-align: center;
      margin-top: 20px;
    }

    .registration-footer a {
      color: var(--primary);
      font-weight: 600;
    }

    .alert {
      padding: 15px 20px;
      border-radius: 8px;
      margin-bottom: 20px;
    }

    .alert-success {
      background: #E8F5E9;
      color: #2E7D32;
      border-left: 4px solid #4CAF50;
    }

    .alert-error {
      background: #FFEBEE;
      color: #C62828;
      border-left: 4px solid #F44336;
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
      .registration-card {
        padding: 24px;
      }

      .form-row {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class RegistrationComponent {
  formData = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    address: '',
    childName: '',
    childBirthDate: '',
    kitaType: '',
    kitaPreference: '',
    specialNeeds: '',
    acceptTerms: false
  };

  isLoading = signal(false);
  successMessage = signal('');
  errorMessage = signal('');

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit(): void {
    this.isLoading.set(true);
    this.successMessage.set('');
    this.errorMessage.set('');

    // Simulate API call
    setTimeout(() => {
      const result = this.authService.register({
        email: this.formData.email,
        password: this.formData.password,
        firstName: this.formData.firstName,
        lastName: this.formData.lastName,
        phone: this.formData.phone,
        address: this.formData.address
      });

      if (result.success) {
        this.successMessage.set(result.message);
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 2000);
      } else {
        this.errorMessage.set(result.message);
      }

      this.isLoading.set(false);
    }, 1000);
  }
}
