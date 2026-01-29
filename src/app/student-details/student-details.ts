import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { StudentService, Student } from '../services/student';

@Component({
  selector: 'app-student-details',
  templateUrl: './student-details.html',
  styleUrls: ['./student-details.css'],
  imports: [CommonModule],
  standalone: true,
})
export class StudentDetailsComponent {
  student!: Student | undefined;

  constructor(
    private route: ActivatedRoute,
    private studentService: StudentService,
  ) {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.student = this.studentService.getStudentById(id);
  }
}
