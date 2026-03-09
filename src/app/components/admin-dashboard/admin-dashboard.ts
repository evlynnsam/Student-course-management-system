import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StudentService, Enrollment, Course } from '../../services/student.services';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-dashboard.html',
  styleUrls: ['./admin-dashboard.css']
})
export class AdminDashboardComponent implements OnInit {
  enrollments: Enrollment[] = [];
  displayEnrollments: Enrollment[] = [];
  courses: Course[] = [];
  instructors: string[] = [];
  selectedInstructor: string = '';
  instructorCourses: Course[] = [];
  courseStudentMap: { [course: string]: Enrollment[] } = {};

  constructor(private studentService: StudentService, private router: Router) {}

  ngOnInit() {
    this.studentService.enrollments$.subscribe(data => {
      this.enrollments = data;
      this.applyFilter();
    });
    this.studentService.courses$.subscribe(courses => {
      this.courses = courses;
      this.instructors = Array.from(new Set(courses.map(c => c.instructor)));
    });
  }

  applyFilter() {
    if (!this.selectedInstructor) {
      this.displayEnrollments = [];
      this.instructorCourses = [];
      this.courseStudentMap = {};
      return;
    }

    const instCourses = this.courses.filter(c => c.instructor === this.selectedInstructor);
    const titles = instCourses.map(c => c.title);
    this.displayEnrollments = this.enrollments.filter(e => titles.includes(e.course));

    this.instructorCourses = instCourses;
    this.courseStudentMap = {};
    instCourses.forEach(c => {
      this.courseStudentMap[c.title] = this.displayEnrollments.filter(e => e.course === c.title);
    });
  }

  goToEnroll(course: string) {
    this.router.navigate(['/enroll'], { queryParams: { course } });
  }

  deletingId: number | null = null;
  showConfirm = false;

  promptDelete(id: number) {
    this.deletingId = id;
    this.showConfirm = true;
  }

  cancelDelete() {
    this.deletingId = null;
    this.showConfirm = false;
  }

  confirmDelete() {
    if (this.deletingId !== null) {
      this.studentService.deleteStudent(this.deletingId);
      this.applyFilter();
    }
    this.cancelDelete();
  }

}
