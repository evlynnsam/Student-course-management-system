import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type UserRole = 'none' | 'admin' | 'instructor';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private state = new BehaviorSubject<{ role: UserRole; username?: string }>({ role: 'none' });
  state$ = this.state.asObservable();

  loginAdmin(username: string) {
    this.state.next({ role: 'admin', username });
  }

  loginInstructor(username: string) {
    this.state.next({ role: 'instructor', username });
  }

  logout() {
    this.state.next({ role: 'none' });
  }

  get current() {
    return this.state.getValue();
  }
}