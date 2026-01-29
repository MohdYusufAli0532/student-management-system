import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { StudentService } from '../services/student';

@Component({
  selector: 'app-add-student',
  templateUrl: './add-student.html',
  styleUrls: ['./add-student.css'],
  imports: [FormsModule],
  standalone: true,
})
export class AddStudentComponent {
  newStudent = {
    id: 0,
    name: '',
    class: '',
    marks: 0,
    attendance: 0,
    status: 'Active',
  };

  constructor(private studentService: StudentService) {}

  add() {
    this.studentService.addStudent({ ...this.newStudent });
    alert('Student Added!');
  }
}
