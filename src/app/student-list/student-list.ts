import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { StudentService, Student } from '../services/student';

@Component({
  selector: 'app-studentlist',
  templateUrl: './student-list.html',
  styleUrls: ['./student-list.css'],
  imports: [CommonModule, RouterModule],
  standalone: true,
})
export class StudentlistComponent {
  students: Student[] = [];

  constructor(
    private studentService: StudentService,
    private router: Router,
  ) {
    this.students = this.studentService.getStudents();
  }

  openDetails(id: number) {
    this.router.navigate(['/student', id]);
  }

  deleteStudent(id: number) {
    const student = this.studentService.getStudentById(id);
    const studentName = student?.name || `Student #${id}`;
    
    const confirmed = confirm(`Are you sure you want to delete ${studentName}? This action cannot be undone.`);
    
    if (confirmed) {
      this.studentService.removeStudent(id);
      this.students = this.studentService.getStudents(); // refresh list
      alert(`${studentName} has been deleted successfully!`);
    }
  }
}
