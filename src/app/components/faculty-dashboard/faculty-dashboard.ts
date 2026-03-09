import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { StudentService, Enrollment, Course, Deadline } from '../../services/student.services';

@Component({
  selector: 'app-faculty-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './faculty-dashboard.html',
  styleUrls: ['./faculty-dashboard.css']
})
export class FacultyDashboardComponent implements OnInit {
  instructor: string = '';
  enrollments: Enrollment[] = [];
  courses: Course[] = [];
  courseCounts: { [course: string]: number } = {};
  myCoursesTitles: string[] = [];

  deadlines: Deadline[] = [];
  newDeadline: Partial<Deadline> = { date: '', note: '' };

  calendarDays: Array<{
    date: string;
    day: number;
    notes: string[];
  }> = [];
  currentYear = new Date().getFullYear();
  currentMonth = new Date().getMonth();
  showCalendar = false;
  monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];

  constructor(
    private route: ActivatedRoute,
    private studentService: StudentService
  ) {}

  ngOnInit() {
    this.instructor = this.route.snapshot.paramMap.get('instructor') || '';
    this.studentService.courses$.subscribe(courses => {
      this.courses = courses;
    });
    this.studentService.enrollments$.subscribe(data => {
      // filter to instructor's courses
      const myCourses = this.courses
        .filter(c => c.instructor === this.instructor)
        .map(c => c.title);
      this.myCoursesTitles = myCourses;
      this.enrollments = data.filter(e => myCourses.includes(e.course));

      // compute counts per course
      this.courseCounts = {};
      this.enrollments.forEach(e => {
        this.courseCounts[e.course] = (this.courseCounts[e.course] || 0) + 1;
      });
    });
    this.studentService.deadlines$.subscribe(list => {
      // only show deadlines for this instructor, sorted by date
      this.deadlines = list
        .filter(d => d.instructor === this.instructor)
        .slice()
        .sort((a,b) => a.date.localeCompare(b.date));
      this.generateCalendar();
    });
  }


  updateGrade(en: Enrollment, grade: string) {
    en.grade = grade;
  }

  submitDeadline() {
    if (this.newDeadline.date && this.newDeadline.note) {
      this.studentService.addDeadline({
        instructor: this.instructor,
        date: this.newDeadline.date,
        note: this.newDeadline.note
      });
      this.newDeadline = { date: '', note: '' };
    }
  }

  toggleCalendar() {
    this.showCalendar = !this.showCalendar;
  }

  dayClicked(day: {date:string, day:number, notes:string[]}) {
    this.newDeadline.date = day.date;
    this.showCalendar = false;
  }

  prevMonth() {
    if (this.currentMonth > 0) {
      this.currentMonth--;
    } else {
      this.currentMonth = 11;
      this.currentYear--;
    }
    this.generateCalendar();
  }

  nextMonth() {
    if (this.currentMonth < 11) {
      this.currentMonth++;
    } else {
      this.currentMonth = 0;
      this.currentYear++;
    }
    this.generateCalendar();
  }

  generateCalendar() {
    const daysInMonth = new Date(this.currentYear, this.currentMonth + 1, 0).getDate();
    this.calendarDays = [];
    for (let d = 1; d <= daysInMonth; d++) {
      const dateStr = `${this.currentYear}-${String(this.currentMonth+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
      const notes = this.deadlines.filter(dl => dl.date === dateStr).map(dl => dl.note);
      this.calendarDays.push({ date: dateStr, day: d, notes });
    }
  }
}
