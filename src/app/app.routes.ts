import { Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard';
import { StudentlistComponent } from './student-list/student-list';
import { StudentDetailsComponent } from './student-details/student-details';
import { AddStudentComponent } from './add-student/add-student';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'students', component: StudentlistComponent },
  { path: 'student/:id', component: StudentDetailsComponent },
  { path: 'add-student', component: AddStudentComponent },
];
