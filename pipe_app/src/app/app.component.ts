import { Component } from '@angular/core';
import { DatePipe, DecimalPipe, CurrencyPipe, CommonModule } from '@angular/common';
import { EmployeeDesignationPipe } from './employee-designation.pipe';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [EmployeeDesignationPipe, DatePipe, DecimalPipe, CurrencyPipe, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.css'
})
export class AppComponent {
  currentDate: Date = new Date();
  amount: number = 1234.567;
  price: number = 99.99;

  // Define an employee table
  employees = [
    { eno: 1, ename: 'John Doe', designation: 'developer' },
    { eno: 2, ename: 'Jane Smith', designation: 'designer' },
    { eno: 3, ename: 'Michael Johnson', designation: 'manager' }
  ];
}
