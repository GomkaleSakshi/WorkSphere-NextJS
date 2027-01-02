import { Component } from '@angular/core';
import { EmployeeCard } from './employees/employee-card/employee-card';

@Component({
  selector: 'app-root',
  imports: [EmployeeCard],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'WorkSphere';
}