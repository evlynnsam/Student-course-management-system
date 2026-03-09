import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StudentService } from '../../services/student.services';
import { Student } from '../../models/student';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './student-list.html',
  styleUrls: ['./student-list.css']
})
export class StudentListComponent implements OnInit {
  
  students: Student[] = [];
  searchTerm: string = '';

  constructor(private studentService: StudentService) {}

  ngOnInit() {
    this.studentService.students$.subscribe(students => {
      this.students = students;
    });
  }

  get filteredStudents() {
    const term = this.searchTerm.toLowerCase().trim();
    return this.students.filter(s => {
      const matchesName = s.name.toLowerCase().includes(term);
      const matchesEmail = s.email.toLowerCase().includes(term);
      const matchesId = term && !isNaN(+term) && s.id === +term;
      return matchesName || matchesEmail || matchesId;
    });
  }

}