import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Student } from '../models/student';

export interface Course {
  id: number;
  title: string;
  instructor: string;
}

export interface Enrollment {
  student: Student;
  course: string;
  grade?: string;
}

export interface Deadline {
  instructor: string;
  date: string; // ISO date string
  note: string;
}

@Injectable({
  providedIn: 'root'
})
export class StudentService {


  private studentsSource = new BehaviorSubject<Student[]>([
  { id: 1, name: 'Alice Johnson', email: 'alice.johnson@email.com', dob: '2000-01-15', phone: '555-1001', address: 'New York', course: 'Web Development' },
  { id: 2, name: 'Bob Smith', email: 'bob.smith@uni.com', dob: '1999-05-22', phone: '555-1002', address: 'L.A.', course: 'Database Systems' },
  { id: 3, name: 'Charlie Brown', email: 'charlie.brown@email.com', dob: '2001-03-12', phone: '555-1003', address: 'Chicago', course: 'Software Engineering' },
  { id: 4, name: 'Diana Prince', email: 'diana.prince@uni.com', dob: '2000-08-30', phone: '555-1004', address: 'Miami', course: 'Machine Learning' },
  { id: 5, name: 'Ethan Hunt', email: 'ethan.hunt@email.com', dob: '1998-11-11', phone: '555-1005', address: 'San Diego', course: 'Cybersecurity' },
  { id: 6, name: 'Fiona Gallagher', email: 'fiona.gallagher@uni.com', dob: '2002-02-20', phone: '555-1006', address: 'Chicago', course: 'Cloud Computing' },
  { id: 7, name: 'George Clooney', email: 'george.clooney@email.com', dob: '1999-07-15', phone: '555-1007', address: 'Houston', course: 'Web Development' },
  { id: 8, name: 'Hannah Montana', email: 'hannah.montana@uni.com', dob: '2001-12-05', phone: '555-1008', address: 'Atlanta', course: 'Database Systems' },
  { id: 9, name: 'Ian Somerhalder', email: 'ian.somerhalder@email.com', dob: '2000-06-20', phone: '555-1009', address: 'Phoenix', course: 'Software Engineering' },
  { id: 10, name: 'Julia Roberts', email: 'julia.roberts@uni.com', dob: '1998-04-17', phone: '555-1010', address: 'New York', course: 'Machine Learning' },
  { id: 11, name: 'Kevin Hart', email: 'kevin.hart@email.com', dob: '1999-09-12', phone: '555-1011', address: 'Philadelphia', course: 'Cybersecurity' },
  { id: 12, name: 'Laura Palmer', email: 'laura.palmer@uni.com', dob: '2000-11-25', phone: '555-1012', address: 'L.A.', course: 'Cloud Computing' },
  { id: 13, name: 'Michael Jordan', email: 'michael.jordan@email.com', dob: '1998-02-17', phone: '555-1013', address: 'San Antonio', course: 'Web Development' },
  { id: 14, name: 'Natalie Portman', email: 'natalie.portman@uni.com', dob: '2001-08-30', phone: '555-1014', address: 'New York', course: 'Database Systems' },
  { id: 15, name: 'Oliver Queen', email: 'oliver.queen@email.com', dob: '1999-03-08', phone: '555-1015', address: 'San Diego', course: 'Software Engineering' },
  { id: 16, name: 'Peter Parker', email: 'peter.parker@uni.com', dob: '2002-05-10', phone: '555-1016', address: 'Atlanta', course: 'Machine Learning' },
  { id: 17, name: 'Quinn Fabray', email: 'quinn.fabray@email.com', dob: '2000-09-02', phone: '555-1017', address: 'Dallas', course: 'Cybersecurity' },
  { id: 18, name: 'Rachel Green', email: 'rachel.green@uni.com', dob: '1998-07-25', phone: '555-1018', address: 'L.A.', course: 'Cloud Computing' },
  { id: 19, name: 'Steve Rogers', email: 'steve.rogers@email.com', dob: '1999-12-20', phone: '555-1019', address: 'Phoenix', course: 'Web Development' },
  { id: 20, name: 'Tony Stark', email: 'tony.stark@uni.com', dob: '1998-05-29', phone: '555-1020', address: 'Miami', course: 'Database Systems' },
  { id: 21, name: 'Ursula Buffay', email: 'ursula.buffay@email.com', dob: '2001-03-18', phone: '555-1021', address: 'Chicago', course: 'Software Engineering' },
  { id: 22, name: 'Victor Stone', email: 'victor.stone@uni.com', dob: '2000-10-15', phone: '555-1022', address: 'San Diego', course: 'Machine Learning' },
  { id: 23, name: 'Wanda Maximoff', email: 'wanda.maximoff@email.com', dob: '1999-08-10', phone: '555-1023', address: 'San Antonio', course: 'Cybersecurity' },
  { id: 24, name: 'Xander Harris', email: 'xander.harris@uni.com', dob: '2000-06-05', phone: '555-1024', address: 'New York', course: 'Cloud Computing' },
  { id: 25, name: 'Yvonne Strahovski', email: 'yvonne.strahovski@email.com', dob: '1998-09-22', phone: '555-1025', address: 'Los Angeles', course: 'Web Development' },
  { id: 26, name: 'Zoe Barnes', email: 'zoe.barnes@uni.com', dob: '2001-01-30', phone: '555-1026', address: 'Los Angeles', course: 'Database Systems' },
  { id: 27, name: 'Aaron Paul', email: 'aaron.paul@email.com', dob: '1999-11-14', phone: '555-1027', address: 'Kansas City', course: 'Software Engineering' },
  { id: 28, name: 'Betty Cooper', email: 'betty.cooper@uni.com', dob: '2000-07-19', phone: '555-1028', address: 'San Anotino', course: 'Machine Learning' },
  { id: 29, name: 'Carl Grimes', email: 'carl.grimes@email.com', dob: '2002-02-11', phone: '555-1029', address: 'Colorado Springs', course: 'Cybersecurity' },
  { id: 30, name: 'Donna Paulsen', email: 'donna.paulsen@uni.com', dob: '1998-06-23', phone: '555-1030', address: 'Houston', course: 'Cloud Computing' },
  { id: 31, name: 'Eva Braun', email: 'eva.braun@email.com', dob: '2001-04-04', phone: '555-1031', address: 'Kansas City', course: 'Computer Networks' },
  { id: 32, name: 'Frank Castle', email: 'frank.castle@uni.com', dob: '2000-10-10', phone: '555-1032', address: 'Atlanta', course: 'Computer Networks' },
  { id: 33, name: 'Grace Hopper', email: 'grace.hopper@email.com', dob: '1999-12-09', phone: '555-1033', address: 'Miami', course: 'Computer Networks' },
  { id: 34, name: 'Harry Potter', email: 'harry.potter@uni.com', dob: '2002-07-31', phone: '555-1034', address: 'Kansas City', course: 'Operating Systems' },
  { id: 35, name: 'Ivy League', email: 'ivy.league@email.com', dob: '2001-08-08', phone: '555-1035', address: 'Omaha', course: 'Operating Systems' },
  { id: 36, name: 'Jack Sparrow', email: 'jack.sparrow@uni.com', dob: '1998-06-09', phone: '555-1036', address: 'Colorado Springs', course: 'Operating Systems' },
  { id: 37, name: 'Karen Gillan', email: 'karen.gillan@uni.com', dob: '2000-08-28', phone: '555-1037', address: 'Chicago', course: 'Artificial Intelligence' },
  { id: 38, name: 'Leo Messi', email: 'leo.messi@email.com', dob: '1987-06-24', phone: '555-1038', address: 'Virginia Beach', course: 'Artificial Intelligence' },
  { id: 39, name: 'Mona Lisa', email: 'mona.lisa@uni.com', dob: '1503-10-01', phone: '555-1039', address: 'Houston', course: 'Artificial Intelligence' },
  { id: 40, name: 'Nancy Drew', email: 'nancy.drew@email.com', dob: '2001-04-28', phone: '555-1040', address: 'L.A.', course: 'Data Structures' },
  { id: 41, name: 'Oscar Wilde', email: 'oscar.wilde@uni.com', dob: '1854-10-16', phone: '555-1041', address: 'New York', course: 'Data Structures' },
  { id: 42, name: 'Pam Beesly', email: 'pam.beesly@email.com', dob: '1988-03-25', phone: '555-1042', address: 'San Diego', course: 'Data Structures' }
]);
  students$ = this.studentsSource.asObservable();

  private coursesSource = new BehaviorSubject<Course[]>([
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
  ]);
  courses$ = this.coursesSource.asObservable();

  private enrollmentsSource = new BehaviorSubject<Enrollment[]>(
    this.studentsSource.value.map(s => ({ student: s, course: s.course, grade: '' }))
  );
  enrollments$ = this.enrollmentsSource.asObservable();

  private deadlinesSource = new BehaviorSubject<Deadline[]>([]);
  deadlines$ = this.deadlinesSource.asObservable();

  addStudent(student: Student) {
    const current = this.studentsSource.value;
    student.id = current.length + 1;
    this.studentsSource.next([...current, student]);
  }

  addEnrollment(student: Student, course: string) {
    const current = this.enrollmentsSource.value;
    this.enrollmentsSource.next([...current, { student, course, grade: '' }]);
   
    if (!this.studentsSource.value.find(s => s.name === student.name && s.email === student.email)) {
      this.addStudent(student);
    }
  }

  deleteStudent(id: number) {
    // remove from student list
    const students = this.studentsSource.value.filter(s => s.id !== id);
    this.studentsSource.next(students);
    // also remove any enrollments for that student
    const enrollments = this.enrollmentsSource.value.filter(e => e.student.id !== id);
    this.enrollmentsSource.next(enrollments);
  }

  addDeadline(deadline: Deadline) {
    const current = this.deadlinesSource.value;
    this.deadlinesSource.next([...current, deadline]);
  }
}