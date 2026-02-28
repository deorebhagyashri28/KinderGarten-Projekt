import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  template: `
    <div class="login-page">
      <div class="container">
        <div class="login-card">
          <div class="login-header">
            <h1>Anmeldung</h1>
            <p>Melden Sie sich an, um sich für einen Kindergartenplatz zu bewerben</p>
          </div>

          @if (errorMessage()) {
            <div class="alert alert-error">
              {{ errorMessage() }}
            </div>
          }

          @if (successMessage()) {
            <div class="alert alert-success">
              {{ successMessage() }}
            </div>
          }

          <form (ngSubmit)="onSubmit()">
            <div class="form-group">
              <label for="email">E-Mail *</label>
              <input 
                type="email" 
                id="email" 
                name="email" 
                [(ngModel)]="email"
                required
                email
                placeholder="ihre.email&#64;beispiel.de">
            </div>

            <div class="form-group">
              <label for="password">Passwort *</label>
              <input 
                type="password" 
                id="password" 
                name="password" 
                [(ngModel)]="password"
                required
                minlength="8"
                placeholder="Mindestens 8 Zeichen">
            </div>

            <div class="form-options">
              <label class="checkbox-label">
                <input type="checkbox" name="rememberMe" [(ngModel)]="rememberMe">
                Angemeldet bleiben
              </label>
              <a href="#" class="forgot-link">Passwort vergessen?</a>
            </div>

            <button 
              type="submit" 
              class="btn btn-primary btn-block"
              [disabled]="isLoading()">
              @if (isLoading()) {
                <span class="loading-spinner"></span> Anmeldung läuft...
              } @else {
                Anmelden
              }
            </button>
          </form>

          <div class="demo-info">
            <p><strong>Demo-Zugang:</strong></p>
            <p>Email: demo&#64;kita-poing.de</p>
            <p>Passwort: demo1234</p>
          </div>

          <div class="login-footer">
            <p>Noch kein Konto? <a routerLink="/registration">Hier registrieren</a></p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .login-page {
      padding: 60px 20px;
      min-height: calc(100vh - 80px);
      background: linear-gradient(180deg, #E3F2FD 0%, var(--background) 100%);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .login-card {
      max-width: 450px;
      width: 100%;
      background: white;
      border-radius: var(--border-radius);
      box-shadow: var(--shadow);
      padding: 40px;
      animation: fadeIn 0.5s ease;
    }

    .login-header {
      text-align: center;
      margin-bottom: 30px;
    }

    .login-header h1 {
      color: var(--accent);
      margin-bottom: 10px;
    }

    .login-header p {
      color: var(--text-secondary);
      font-size: 0.95rem;
    }

    .form-options {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 24px;
    }

    .checkbox-label {
      display: flex;
      align-items: center;
      gap: 8px;
      cursor: pointer;
      font-size: 0.9rem;
    }

    .checkbox-label input {
      width: auto;
    }

    .forgot-link {
      color: var(--accent);
      font-size: 0.9rem;
    }

    .forgot-link:hover {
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

    .demo-info {
      background: #FFF8E1;
      border-radius: 8px;
      padding: 16px;
      margin-top: 20px;
      text-align: center;
      font-size: 0.9rem;
    }

    .demo-info p {
      margin: 4px 0;
      color: #795548;
    }

    .login-footer {
      text-align: center;
      margin-top: 20px;
    }

    .login-footer a {
      color: var(--accent);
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
      .login-card {
        padding: 24px;
      }

      .form-options {
        flex-direction: column;
        gap: 12px;
        align-items: flex-start;
      }
    }
  `]
})
export class LoginComponent {
  email = '';
  password = '';
  rememberMe = false;
  
  isLoading = signal(false);
  errorMessage = signal('');
  successMessage = signal('');

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit(): void {
    if (!this.email || !this.password) {
      this.errorMessage.set('Bitte füllen Sie alle Felder aus');
      return;
    }

    this.isLoading.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');

    // Simulate API call
    setTimeout(() => {
      const result = this.authService.login(this.email, this.password);

      if (result.success) {
        this.successMessage.set(result.message);
        setTimeout(() => {
          this.router.navigate(['/dashboard']);
        }, 1000);
      } else {
        this.errorMessage.set(result.message);
      }

      this.isLoading.set(false);
    }, 1000);
  }
}
