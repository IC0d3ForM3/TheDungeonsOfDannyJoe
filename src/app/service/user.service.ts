
import { Injectable, signal } from '@angular/core';
import { API_BASE_URL } from '../api-config';


@Injectable({ providedIn: 'root' })
export class UserService {
  private loggedIn = signal(false);
  private user: any = null;
  private permissions: string[] = [];

  constructor() {
    // Restore from localStorage if available
    const stored = localStorage.getItem('tdodj_user');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        this.user = parsed.user;
        this.permissions = parsed.permissions || [];
        this.loggedIn.set(!!parsed.user);
      } catch {}
    }
  }

  async createUser(user: { firstName: string; lastName: string; username: string; email: string; password: string }) {
    const response = await fetch(`${API_BASE_URL}/api/users`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(user)
    });
    if (!response.ok) {
      throw new Error('Failed to create user');
    }
    return response.json();
  }

  async login(username: string, password: string) {
    const response = await fetch(`${API_BASE_URL}/api/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Login failed');
    }
    const user = await response.json();
    this.user = user;
    this.permissions = user.permissions || [];
    this.loggedIn.set(true);
    // Persist to localStorage
    localStorage.setItem('tdodj_user', JSON.stringify({ user, permissions: this.permissions }));
    if (user && user.userguid) {
      localStorage.setItem('userguid', user.userguid);
    }
    return user;
  }

  isLoggedIn() {
    return this.loggedIn();
  }

  getUser() {
    return this.user;
  }

  getPermissions() {
    return this.permissions;
  }

  setLoggedIn(value: boolean) {
    this.loggedIn.set(value);
  }

  logout() {
    this.loggedIn.set(false);
    this.user = null;
    this.permissions = [];
    localStorage.removeItem('tdodj_user');
  }
}
