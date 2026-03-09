import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService, UserRole } from '../../services/auth.service';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterModule, CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class NavbarComponent {
  role$: Observable<UserRole>;
  username$: Observable<string | undefined>;

  constructor(private auth: AuthService, private router: Router) {
    this.role$ = this.auth.state$.pipe(map(s => s.role));
    this.username$ = this.auth.state$.pipe(map(s => s.username));
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
