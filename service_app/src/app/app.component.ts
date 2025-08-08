import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { StudentService } from './student.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  newStudent: string = '';  // For ngModel
  students: string[] = [];  // Student list

  constructor(private studentService: StudentService) {
    this.students = this.studentService.getStudents();
  }

  // Add new student
  addStudent(): void {
    if (this.newStudent) {
      this.studentService.addStudent(this.newStudent);
      this.newStudent = '';
    }
  }

  // Remove student
  removeStudent(index: number): void {
    this.studentService.removeStudent(index);
  }
}
