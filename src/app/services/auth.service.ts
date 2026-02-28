import { Injectable, signal, computed } from '@angular/core';
import { User, RegistrationData, ApplicationData } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUser = signal<User | null>(null);
  private applications = signal<ApplicationData[]>([]);

  readonly user = this.currentUser.asReadonly();
  readonly isLoggedIn = computed(() => this.currentUser() !== null);
  readonly userApplications = this.applications.asReadonly();

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage(): void {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      this.currentUser.set(JSON.parse(savedUser));
    }
    const savedApps = localStorage.getItem('applications');
    if (savedApps) {
      this.applications.set(JSON.parse(savedApps));
    }
  }

  register(data: RegistrationData): { success: boolean; message: string } {
    const users = this.getStoredUsers();
    
    if (users.find(u => u.email === data.email)) {
      return { success: false, message: 'Email already registered' };
    }

    const newUser: User = {
      id: Date.now(),
      email: data.email,
      password: data.password,
      firstName: data.firstName,
      lastName: data.lastName,
      phone: data.phone,
      address: data.address,
      registeredDate: new Date().toISOString()
    };

    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    return { success: true, message: 'Registration successful! Please login.' };
  }

  login(email: string, password: string): { success: boolean; message: string } {
    const users = this.getStoredUsers();
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
      this.currentUser.set(user);
      localStorage.setItem('currentUser', JSON.stringify(user));
      return { success: true, message: 'Login successful!' };
    }

    // Demo login for testing
    if (email === 'demo@kita-poing.de' && password === 'demo1234') {
      const demoUser: User = {
        id: 1,
        email: 'demo@kita-poing.de',
        password: 'demo1234',
        firstName: 'Demo',
        lastName: 'User',
        phone: '+49 123 456789',
        address: 'Musterstraße 1, 85586 Poing',
        registeredDate: new Date().toISOString()
      };
      this.currentUser.set(demoUser);
      localStorage.setItem('currentUser', JSON.stringify(demoUser));
      return { success: true, message: 'Demo login successful!' };
    }

    return { success: false, message: 'Invalid email or password' };
  }

  logout(): void {
    this.currentUser.set(null);
    localStorage.removeItem('currentUser');
  }

  applyForPlace(data: Omit<ApplicationData, 'id' | 'status' | 'applicationDate'>): { success: boolean; message: string } {
    const newApplication: ApplicationData = {
      ...data,
      id: Date.now(),
      status: 'pending',
      applicationDate: new Date().toISOString()
    };

    this.applications.update(apps => [...apps, newApplication]);
    localStorage.setItem('applications', JSON.stringify(this.applications()));

    return { 
      success: true, 
      message: 'Vielen Dank! Wir werden uns in Kürze bezüglich der Verfügbarkeit bei Ihnen melden.' 
    };
  }

  private getStoredUsers(): User[] {
    const users = localStorage.getItem('users');
    return users ? JSON.parse(users) : [];
  }
}
