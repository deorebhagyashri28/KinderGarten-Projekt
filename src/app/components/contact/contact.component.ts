import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="contact-page">
      <div class="container">
        <div class="page-header">
          <h1>Kontakt</h1>
          <p>Wir freuen uns auf Ihre Nachricht</p>
        </div>

        <div class="contact-grid">
          <div class="contact-info">
            <div class="info-card">
              <div class="info-icon">📍</div>
              <h3>Adresse</h3>
              <p>Kita Poing Verwaltung</p>
              <p>Marktplatz 1</p>
              <p>85586 Poing</p>
            </div>

            <div class="info-card">
              <div class="info-icon">📞</div>
              <h3>Telefon</h3>
              <p>+49 8121 123456</p>
              <p>Mo-Fr: 8:00 - 16:00 Uhr</p>
            </div>

            <div class="info-card">
              <div class="info-icon">✉️</div>
              <h3>E-Mail</h3>
              <p>info&#64;kita-poing.de</p>
            </div>
          </div>

          <div class="contact-form-wrapper">
            <div class="form-card">
              <h2>Nachricht senden</h2>
              
              @if (successMessage()) {
                <div class="alert alert-success">
                  {{ successMessage() }}
                </div>
              }

              <form (ngSubmit)="onSubmit()">
                <div class="form-group">
                  <label for="name">Name *</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    [(ngModel)]="formData.name"
                    required>
                </div>

                <div class="form-group">
                  <label for="email">E-Mail *</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    [(ngModel)]="formData.email"
                    required
                    email>
                </div>

                <div class="form-group">
                  <label for="subject">Betreff *</label>
                  <select 
                    id="subject" 
                    name="subject" 
                    [(ngModel)]="formData.subject"
                    required>
                    <option value="">Bitte wählen...</option>
                    <option value="general">Allgemeine Anfrage</option>
                    <option value="admission">Aufnahme</option>
                    <option value="complaint">Beschwerde</option>
                    <option value="other">Sonstiges</option>
                  </select>
                </div>

                <div class="form-group">
                  <label for="message">Nachricht *</label>
                  <textarea 
                    id="message" 
                    name="message" 
                    [(ngModel)]="formData.message"
                    required
                    rows="5"></textarea>
                </div>

                <button 
                  type="submit" 
                  class="btn btn-primary btn-block"
                  [disabled]="isLoading()">
                  @if (isLoading()) {
                    <span class="loading-spinner"></span> Senden...
                  } @else {
                    Nachricht senden
                  }
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .contact-page {
      padding: 60px 20px;
      min-height: calc(100vh - 80px);
    }

    .page-header {
      text-align: center;
      margin-bottom: 50px;
    }

    .page-header h1 {
      color: var(--primary);
      margin-bottom: 10px;
    }

    .contact-grid {
      display: grid;
      grid-template-columns: 1fr 2fr;
      gap: 40px;
      max-width: 1100px;
      margin: 0 auto;
    }

    .contact-info {
      display: flex;
      flex-direction: column;
      gap: 24px;
    }

    .info-card {
      background: white;
      border-radius: var(--border-radius);
      padding: 24px;
      box-shadow: var(--shadow);
      transition: var(--transition);
    }

    .info-card:hover {
      transform: translateY(-4px);
      box-shadow: var(--shadow-hover);
    }

    .info-icon {
      font-size: 2.5rem;
      margin-bottom: 12px;
    }

    .info-card h3 {
      color: var(--primary);
      margin-bottom: 12px;
    }

    .info-card p {
      margin: 4px 0;
      font-size: 0.95rem;
    }

    .form-card {
      background: white;
      border-radius: var(--border-radius);
      padding: 32px;
      box-shadow: var(--shadow);
    }

    .form-card h2 {
      margin-bottom: 24px;
      color: var(--text-primary);
    }

    .btn-block {
      width: 100%;
      padding: 14px;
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
      .contact-grid {
        grid-template-columns: 1fr;
      }

      .contact-info {
        flex-direction: row;
        flex-wrap: wrap;
      }

      .info-card {
        flex: 1 1 200px;
      }
    }
  `]
})
export class ContactComponent {
  formData = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };

  isLoading = signal(false);
  successMessage = signal('');

  onSubmit(): void {
    if (!this.formData.name || !this.formData.email || !this.formData.message) {
      return;
    }

    this.isLoading.set(true);

    // Simulate API call
    setTimeout(() => {
      this.successMessage.set('Vielen Dank für Ihre Nachricht! Wir werden uns in Kürze bei Ihnen melden.');
      this.formData = { name: '', email: '', subject: '', message: '' };
      this.isLoading.set(false);
    }, 1500);
  }
}
