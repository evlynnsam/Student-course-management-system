import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Course } from '../../models/course';

@Component({
  selector: 'app-course-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './course-list.html',
  styleUrls: ['./course-list.css']
})
export class CourseListComponent {

  searchTerm: string = '';

  courses: Course[] = [
    { id: 1, title: 'Web Development', instructor: 'Dr. Smith' },
    { id: 2, title: 'Database Systems', instructor: 'Dr. John' },
    { id: 3, title: 'Software Engineering', instructor: 'Dr. Lee' },
    { id: 4, title: 'Computer Networks', instructor: 'Dr. Kim' },
    { id: 5, title: 'Operating Systems', instructor: 'Dr. Patel' },
    { id: 6, title: 'Artificial Intelligence', instructor: 'Dr. Turing' },
    { id: 7, title: 'Machine Learning', instructor: 'Dr. Ng' },
    { id: 8, title: 'Data Structures', instructor: 'Dr. Knuth' },
    { id: 9, title: 'Cybersecurity', instructor: 'Dr. Schneier' },
    { id: 10, title: 'Cloud Computing', instructor: 'Dr. Bezos' }
  ];

  get filteredCourses() {
    return this.courses.filter(c =>
      c.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      c.instructor.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

}
