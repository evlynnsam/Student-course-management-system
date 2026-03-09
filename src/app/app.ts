import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from './components/navbar/navbar';
import { FooterComponent } from './components/footer/footer';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { AuthService } from './services/auth.service';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, NavbarComponent, FooterComponent, FontAwesomeModule],
  template: `
    <ng-container *ngIf="(role$ | async) !== 'none'">
      <app-navbar></app-navbar>
    </ng-container>
    <div class="content">
      <router-outlet></router-outlet>
    </div>
    <app-footer></app-footer>
  `,
  styleUrls: ['./app.css']
})
export class App {
  role$: Observable<string>;
  constructor(private auth: AuthService) {
    this.role$ = this.auth.state$.pipe(map(s => s.role));
  }
}
