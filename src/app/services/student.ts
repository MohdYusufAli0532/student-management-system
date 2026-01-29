import { Injectable } from '@angular/core';

export interface Student {
  id: number;
  name: string;
  class: string;
  marks: number;
  attendance: number;
  status: string;
}

@Injectable({
  providedIn: 'root',
})
export class StudentService {
  // Initial data
  students: Student[] = [
    { id: 101, name: 'Ayaan Khan', class: '10', marks: 85, attendance: 92, status: 'Active' },
    { id: 102, name: 'Priya Sharma', class: '9', marks: 72, attendance: 88, status: 'Inactive' },
    { id: 103, name: 'Rahul Verma', class: '12', marks: 91, attendance: 96, status: 'Active' },
  ];

  constructor() {}

  getStudents() {
    return this.students;
  }

  getStudentById(id: number) {
    return this.students.find((s) => s.id === id);
  }

  addStudent(student: Student) {
    this.students.push(student);
  }

  removeStudent(id: number) {
    this.students = this.students.filter((s) => s.id !== id);
  }
}
