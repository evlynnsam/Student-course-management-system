import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { StudentService, Course } from '../../services/student.services';
import { Student } from '../../models/student';

@Component({
  selector: 'app-enroll-student',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './enroll-student.html',
  styleUrls: ['./enroll-student.css']
})
export class EnrollStudentComponent implements OnInit {
  studentName: string = '';
  studentDOB: string = '';
  studentPhone: string = '';
  studentAddress: string = '';
  studentEmail: string = '';
  courseName: string = '';

  courses: Course[] = [];

  constructor(
    private studentService: StudentService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.studentService.courses$.subscribe(data => {
      this.courses = data;
      const courseParam = this.route.snapshot.queryParamMap.get('course');
      if (courseParam && this.courses.find(c => c.title === courseParam)) {
        this.courseName = courseParam;
      }
    });
  }

  enrollStudent() {
    if (!this.studentName || !this.courseName) return;

    const newStudent: Student = {
      id: 0,
      name: this.studentName,
      email: this.studentEmail,
      dob: this.studentDOB,
      phone: this.studentPhone,
      address: this.studentAddress,
      course: this.courseName
    };

    this.studentService.addStudent(newStudent);
    this.studentService.addEnrollment(newStudent, this.courseName);

    this.studentName = '';
    this.studentEmail = '';
    this.studentDOB = '';
    this.studentPhone = '';
    this.studentAddress = '';
    this.courseName = '';

    this.router.navigate(['/students']);
  }
}