import { Component, signal, computed, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { EVENTS } from '../../models/event.model';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="dashboard-page">
      <div class="container">
        <div class="dashboard-header">
          <div class="welcome-section">
            <h1>Willkommen im Dashboard</h1>
            <p>Hier finden Sie alle aktuellen Veranstaltungen und Programme aus unseren Kindergärten in Poing</p>
          </div>
          @if (user(); as u) {
            <div class="user-info">
              <span class="user-name">{{ u.firstName }} {{ u.lastName }}</span>
              <button class="btn btn-outline btn-sm" (click)="logout()">Abmelden</button>
            </div>
          }
        </div>

        <div class="stats-row">
          <div class="stat-card">
            <div class="stat-icon">📅</div>
            <div class="stat-content">
              <span class="stat-number">{{ upcomingEvents().length }}</span>
              <span class="stat-label">Kommende Veranstaltungen</span>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon">🏫</div>
            <div class="stat-content">
              <span class="stat-number">{{ uniqueKitas() }}</span>
              <span class="stat-label">Kindergärten in Poing</span>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon">📆</div>
            <div class="stat-content">
              <span class="stat-number">{{ thisMonthEvents() }}</span>
              <span class="stat-label">Veranstaltungen diesen Monat</span>
            </div>
          </div>
        </div>

        <div class="filters-section">
          <div class="filter-group">
            <label for="kitaFilter">Nach Kita filtern:</label>
            <select id="kitaFilter" [(ngModel)]="selectedKita" (change)="filterEvents()">
              <option value="all">Alle Kindergärten</option>
              <option value="Kita Sonnenschein">Kita Sonnenschein</option>
              <option value="Kita Regenbogen">Kita Regenbogen</option>
              <option value="Kita Waldorf">Kita Waldorf</option>
              <option value="Kita Kleine Strolche">Kita Kleine Strolche</option>
              <option value="Kita Bunte Welt">Kita Bunte Welt</option>
            </select>
          </div>
          
          <div class="filter-group">
            <label for="categoryFilter">Nach Kategorie filtern:</label>
            <select id="categoryFilter" [(ngModel)]="selectedCategory" (change)="filterEvents()">
              <option value="all">Alle Kategorien</option>
              <option value="festival">Festivals</option>
              <option value="workshop">Workshops</option>
              <option value="sports">Sport</option>
              <option value="celebration">Feiern</option>
              <option value="education">Bildung</option>
            </select>
          </div>

          <div class="filter-group">
            <label for="sortBy">Sortieren nach:</label>
            <select id="sortBy" [(ngModel)]="sortBy" (change)="sortEvents()">
              <option value="date">Datum</option>
              <option value="name">Name</option>
              <option value="kita">Kita</option>
            </select>
          </div>
        </div>

        <div class="events-grid">
          @for (event of filteredEvents(); track event.id) {
            <div class="event-card" [class]="event.category">
              <div class="event-header">
                <span class="event-category">{{ getCategoryLabel(event.category) }}</span>
                <span class="event-date">{{ event.date | date:'dd.MM.yyyy' }}</span>
              </div>
              
              <h3>{{ event.name }}</h3>
              <p class="event-location">📍 {{ event.location }}</p>
              <p class="event-time">🕐 {{ event.time }}</p>
              <p class="event-description">{{ event.description }}</p>
              
              <div class="event-footer">
                <span class="kita-badge">{{ event.kitaName }}</span>
              </div>
            </div>
          }
        </div>

        @if (filteredEvents().length === 0) {
          <div class="no-events">
            <p>Keine Veranstaltungen gefunden.</p>
          </div>
        }

        <div class="calendar-section">
          <h2>Veranstaltungskalender</h2>
          <div class="calendar-grid">
            @for (month of months; track month) {
              <div class="month-card">
                <h3>{{ month }}</h3>
                <div class="month-events">
                  @for (event of getEventsByMonth(month); track event.id) {
                    <div class="mini-event">
                      <span class="mini-date">{{ event.date | date:'dd' }}</span>
                      <span class="mini-name">{{ event.name }}</span>
                    </div>
                  }
                </div>
              </div>
            }
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-page { padding: 40px 20px; min-height: calc(100vh - 80px); background: var(--background); }
    .dashboard-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 40px; flex-wrap: wrap; gap: 20px; }
    .welcome-section h1 { color: var(--primary); margin-bottom: 8px; }
    .user-info { display: flex; align-items: center; gap: 16px; }
    .user-name { font-weight: 600; color: var(--text-primary); }
    .btn-sm { padding: 8px 16px; font-size: 0.9rem; }
    .stats-row { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 24px; margin-bottom: 40px; }
    .stat-card { background: white; border-radius: var(--border-radius); padding: 24px; display: flex; align-items: center; gap: 16px; box-shadow: var(--shadow); }
    .stat-icon { font-size: 2.5rem; }
    .stat-content { display: flex; flex-direction: column; }
    .stat-number { font-size: 2rem; font-weight: 700; color: var(--primary); }
    .stat-label { font-size: 0.9rem; color: var(--text-secondary); }
    .filters-section { display: flex; gap: 20px; margin-bottom: 40px; flex-wrap: wrap; background: white; padding: 20px; border-radius: var(--border-radius); box-shadow: var(--shadow); }
    .filter-group { display: flex; align-items: center; gap: 10px; }
    .filter-group label { font-weight: 600; white-space: nowrap; }
    .filter-group select { padding: 8px 16px; border: 2px solid #E0E0E0; border-radius: 8px; font-size: 0.95rem; font-family: 'Nunito', sans-serif; min-width: 180px; }
    .events-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 24px; margin-bottom: 60px; }
    .event-card { background: white; border-radius: var(--border-radius); padding: 24px; box-shadow: var(--shadow); transition: var(--transition); border-left: 4px solid var(--primary); }
    .event-card:hover { transform: translateY(-4px); box-shadow: var(--shadow-hover); }
    .event-card.festival { border-left-color: #FF9800; }
    .event-card.workshop { border-left-color: #9C27B0; }
    .event-card.sports { border-left-color: #2196F3; }
    .event-card.celebration { border-left-color: #E91E63; }
    .event-card.education { border-left-color: #4CAF50; }
    .event-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
    .event-category { padding: 4px 12px; border-radius: 12px; font-size: 0.8rem; font-weight: 600; background: var(--background); color: var(--text-secondary); }
    .event-date { font-size: 0.9rem; color: var(--text-secondary); }
    .event-card h3 { color: var(--text-primary); margin-bottom: 12px; }
    .event-location, .event-time { font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 6px; }
    .event-description { font-size: 0.95rem; margin: 12px 0; line-height: 1.5; }
    .event-footer { margin-top: 16px; }
    .kita-badge { display: inline-block; padding: 6px 14px; background: #E3F2FD; color: #1565C0; border-radius: 20px; font-size: 0.85rem; font-weight: 600; }
    .no-events { text-align: center; padding: 60px 20px; color: var(--text-secondary); }
    .calendar-section { margin-top: 60px; }
    .calendar-section h2 { margin-bottom: 30px; text-align: center; }
    .calendar-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; }
    .month-card { background: white; border-radius: var(--border-radius); padding: 20px; box-shadow: var(--shadow); }
    .month-card h3 { color: var(--primary); margin-bottom: 16px; font-size: 1.1rem; }
    .month-events { display: flex; flex-direction: column; gap: 8px; }
    .mini-event { display: flex; align-items: center; gap: 10px; padding: 8px; background: var(--background); border-radius: 6px; }
    .mini-date { font-weight: 700; color: var(--primary); min-width: 24px; }
    .mini-name { font-size: 0.85rem; color: var(--text-secondary); }
    @media (max-width: 768px) {
      .dashboard-header { flex-direction: column; }
      .filters-section { flex-direction: column; }
      .filter-group { width: 100%; }
      .filter-group select { width: 100%; }
      .events-grid { grid-template-columns: 1fr; }
    }
  `]
})
export class DashboardComponent {
  private authService = inject(AuthService);
  
  events = EVENTS;
  filteredEvents = signal([...this.events]);
  
  selectedKita = 'all';
  selectedCategory = 'all';
  sortBy = 'date';
  
  months = ['Juni 2024', 'Juli 2024', 'August 2024', 'September 2024', 'Oktober 2024', 'Dezember 2024'];

  user = this.authService.user;

  upcomingEvents = computed(() => {
    const now = new Date();
    return this.events.filter(e => new Date(e.date) >= now);
  });

  uniqueKitas = computed(() => {
    return new Set(this.events.map(e => e.kitaName)).size;
  });

  thisMonthEvents = computed(() => {
    const now = new Date();
    return this.events.filter(e => {
      const eventDate = new Date(e.date);
      return eventDate.getMonth() === now.getMonth() && eventDate.getFullYear() === now.getFullYear();
    });
  });

  filterEvents(): void {
    let result = [...this.events];
    
    if (this.selectedKita !== 'all') {
      result = result.filter(e => e.kitaName === this.selectedKita);
    }
    
    if (this.selectedCategory !== 'all') {
      result = result.filter(e => e.category === this.selectedCategory);
    }
    
    this.filteredEvents.set(result);
    this.sortEvents();
  }

  sortEvents(): void {
    let current = [...this.filteredEvents()];
    
    switch (this.sortBy) {
      case 'date':
        current.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
        break;
      case 'name':
        current.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'kita':
        current.sort((a, b) => a.kitaName.localeCompare(b.kitaName));
        break;
    }
    
    this.filteredEvents.set(current);
  }

  getCategoryLabel(category: string): string {
    const labels: { [key: string]: string } = {
      festival: 'Festival',
      workshop: 'Workshop',
      sports: 'Sport',
      celebration: 'Feier',
      education: 'Bildung'
    };
    return labels[category] || category;
  }

  getEventsByMonth(month: string): typeof EVENTS {
    const [monthName, year] = month.split(' ');
    const monthMap: { [key: string]: number } = {
      'Januar': 0, 'Februar': 1, 'März': 2, 'April': 3, 'Mai': 4, 'Juni': 5,
      'Juli': 6, 'August': 7, 'September': 8, 'Oktober': 9, 'November': 10, 'Dezember': 11
    };
    const monthNum = monthMap[monthName];
    const yearNum = parseInt(year);
    
    return this.events.filter(e => {
      const eventDate = new Date(e.date);
      return eventDate.getMonth() === monthNum && eventDate.getFullYear() === yearNum;
    });
  }

  logout(): void {
    this.authService.logout();
  }
}
