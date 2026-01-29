import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { StudentService, Student } from '../services/student';

@Component({
  selector: 'app-dashboard',
  imports: [RouterModule, CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
  standalone: true,
})
export class DashboardComponent implements OnInit {
  students: Student[] = [];
  totalStudents: number = 0;
  activeStudents: number = 0;
  newAdmissions: number = 0;

  constructor(private studentService: StudentService) {}

  ngOnInit() {
    this.loadStudentData();
  }

  loadStudentData() {
    this.students = this.studentService.getStudents();
    this.totalStudents = this.students.length;
    this.activeStudents = this.students.filter(s => s.status === 'Active').length;
    this.newAdmissions = Math.floor(this.totalStudents * 0.1);
  }
}
