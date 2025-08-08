import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  private students: string[] = []; // Internal array to store student names

  constructor() {}

  // Add student
  addStudent(name: string): void {
    this.students.push(name);
  }

  // Remove student by index
  removeStudent(index: number): void {
    this.students.splice(index, 1);
  }

  // Get all students
  getStudents(): string[] {
    return this.students;
  }
}
