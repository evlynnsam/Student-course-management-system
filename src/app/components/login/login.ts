import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { StudentService } from '../../services/student.services';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  username: string = '';
  password: string = '';
  error: string = '';

  instructors: string[] = [];

  constructor(
    private router: Router,
    private studentService: StudentService,
    private auth: AuthService
  ) {
    this.studentService.courses$.subscribe(courses => {
      this.instructors = Array.from(new Set(courses.map(c => c.instructor)));
    });
  }

  login() {
    this.error = '';
    if (this.username === 'admin' && this.password === 'admin123') {
      this.auth.loginAdmin(this.username);
      this.router.navigate(['/admin']);
      return;
    }
    if (this.instructors.includes(this.username) && this.password === 'teach123') {
      this.auth.loginInstructor(this.username);
      this.router.navigate(['/faculty', this.username]);
      return;
    }
    this.error = 'Invalid credentials';
  }
}
