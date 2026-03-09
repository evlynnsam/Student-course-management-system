// dashboard.ts
import { Component, AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FontAwesomeModule, FaIconLibrary } from '@fortawesome/angular-fontawesome';
import { faUserGraduate, faBook } from '@fortawesome/free-solid-svg-icons';
import { StudentService } from '../../services/student.services';
import Chart from 'chart.js/auto';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FontAwesomeModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent implements AfterViewInit {

  totalStudents = 0;
  totalCourses = 0;

  courseCounts: { [course: string]: number } = {};
  topCourses: Array<{ course: string; count: number }> = [];

  @ViewChild('courseChart') courseChartRef!: ElementRef<HTMLCanvasElement>;
  private chart: Chart | null = null;

  constructor(private studentService: StudentService, library: FaIconLibrary) {
    library.addIcons(faUserGraduate, faBook);

    this.studentService.students$.subscribe(data => {
      this.totalStudents = data.length;
      this.updateCourseStats(data);
    });
    this.studentService.courses$.subscribe(data => this.totalCourses = data.length);
  }

  ngAfterViewInit() {
    const ctx = this.courseChartRef.nativeElement.getContext('2d');
    if (ctx) {
      this.chart = new Chart(ctx, {
        type: 'pie',
        data: {
          labels: [],
          datasets: [{
            data: [],
            backgroundColor: [
              '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40'
            ]
          }]
        },
        options: {
          responsive: true,
          plugins: {
            legend: { position: 'bottom' }
          }
        }
      });
    }
  }

  private updateCourseStats(students: any[]) {
    const counts: { [course: string]: number } = {};
    students.forEach(s => {
      if (s.course) {
        counts[s.course] = (counts[s.course] || 0) + 1;
      }
    });
    this.courseCounts = counts;

    this.topCourses = Object.entries(counts)
      .map(([course, count]) => ({ course, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    if (this.chart) {
      this.chart.data.labels = Object.keys(counts);
      this.chart.data.datasets![0].data = Object.values(counts);
      this.chart.update();
    }
  }

}