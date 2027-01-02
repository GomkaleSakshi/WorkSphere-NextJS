import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  employees = [
    { id: 1, name: 'Rahul', department: 'Development' },
    { id: 2, name: 'Priya', department: 'Testing' },
    { id: 3, name: 'Amit', department: 'Design' }
  ];

  getEmployees() {
    return this.employees;
  }
}
