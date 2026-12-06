import { Injectable, signal } from '@angular/core';
import { Observable, of } from 'rxjs';
import { User, AuthResult } from '../models/user';

const USERS_KEY = 'mock_users';
const TOKEN_KEY = 'auth_token';
const CURRENT_USER_KEY = 'current_user';

@Injectable({ providedIn: 'root' })
export class AuthService {
  currentUser = signal<Omit<User, 'password'> | null>(this.loadCurrentUser());

  register(data: Omit<User, 'id'>): Observable<AuthResult> {
    const users = this.loadUsers();

    if (users.some(u => u.email.toLowerCase() === data.email.toLowerCase())) {
      return of({ success: false, message: 'AUTH.EMAIL_TAKEN' });
    }

    const newUser: User = { ...data, id: Date.now() };
    users.push(newUser);
    this.saveUsers(users);

    return of({ success: true });
  }

  login(email: string, password: string): Observable<AuthResult> {
    const users = this.loadUsers();
    const user = users.find(
      u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );

    if (!user) {
      return of({ success: false, message: 'AUTH.INVALID_CREDENTIALS' });
    }

    const { password: _pw, ...safeUser } = user;
    const token = btoa(`${user.id}:${user.email}:${Date.now()}`);

    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(safeUser));
    this.currentUser.set(safeUser);

    return of({ success: true, user: safeUser, token });
  }

  logout(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(CURRENT_USER_KEY);
    this.currentUser.set(null);
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem(TOKEN_KEY);
  }

  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  updateProfile(data: Partial<Omit<User, 'id' | 'password'>>): Observable<AuthResult> {
    const current = this.currentUser();
    if (!current) return of({ success: false, message: 'AUTH.NOT_LOGGED_IN' });

    const users = this.loadUsers();
    const idx = users.findIndex(u => u.id === current.id);
    if (idx === -1) return of({ success: false, message: 'AUTH.USER_NOT_FOUND' });

    users[idx] = { ...users[idx], ...data };
    this.saveUsers(users);

    const { password: _pw, ...safeUser } = users[idx];
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(safeUser));
    this.currentUser.set(safeUser);

    return of({ success: true, user: safeUser });
  }

  private loadUsers(): User[] {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  }

  private saveUsers(users: User[]): void {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }

  private loadCurrentUser(): Omit<User, 'password'> | null {
    const raw = localStorage.getItem(CURRENT_USER_KEY);
    return raw ? JSON.parse(raw) : null;
  }
}