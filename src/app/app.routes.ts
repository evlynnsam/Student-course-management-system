import { Routes } from '@angular/router';

import { DashboardComponent } from './components/dashboard/dashboard';
import { StudentListComponent } from './components/student-list/student-list';
import { CourseListComponent } from './components/course-list/course-list';
import { EnrollStudentComponent } from './components/enroll-student/enroll-student';
import { AdminDashboardComponent } from './components/admin-dashboard/admin-dashboard';
import { LoginComponent } from './components/login/login';
import { FacultyDashboardComponent } from './components/faculty-dashboard/faculty-dashboard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'admin', component: AdminDashboardComponent },
  { path: 'faculty/:instructor', component: FacultyDashboardComponent },
  { path: 'students', component: StudentListComponent },
  { path: 'courses', component: CourseListComponent },
  { path: 'enroll', component: EnrollStudentComponent }
];