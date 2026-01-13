import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { NgbModal, NgbNavModule } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-employees',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    HttpClientModule,
    NgbNavModule
  ],
  templateUrl: './employees.component.html',
  styleUrl: './employees.component.css'
})
export class EmployeesComponent implements OnInit {

  employeeForm: FormGroup;
  employees: any[] = [];
  roles = ['Employee'];

  private apiUrl = 'https://localhost:7126/api/employee';

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private modalService: NgbModal
  ) {
    this.employeeForm = this.fb.group({
      id: [0],
      nm: [''],
      password: [''],
      Role: ['Employee'] 
    });
  }

  ngOnInit(): void {
    this.loadEmployees();
  }

  get c() {
    return this.employeeForm.controls;
  }


  loadEmployees() {
    this.http.get<any[]>(this.apiUrl).subscribe(res => {
      this.employees = res;
    });
  }
formMessage = '';


saveEmployee() {
  if (this.employeeForm.invalid) {
    this.employeeForm.markAllAsTouched();
    return;
  }

  const employeeData = this.employeeForm.value;

  if (employeeData.id && employeeData.id > 0) {
    
    this.http.put(`${this.apiUrl}/${employeeData.id}`, employeeData).subscribe({
      next: res => {
        this.formMessage = 'Employee updated successfully!';
        this.modalService.dismissAll(); 
        this.resetForm();
        this.loadEmployees();
      },
      error: err => {
        console.error('Update failed', err);
        this.formMessage = 'Failed to update employee. Please try again.';
      }
    });
  } else {
    
    this.http.post(this.apiUrl, employeeData).subscribe({
      next: res => {
        this.formMessage = 'Employee created successfully!';
        this.modalService.dismissAll();
        this.resetForm();
        this.loadEmployees();
      },
      error: err => {
        console.error('Create failed', err);
        this.formMessage = 'Failed to create employee.';
      }
    });
  }
}


openEditModal(emp: any, content: any) {
  this.employeeForm.patchValue({
    id: emp.id,
    nm: emp.username,
    password: emp.password,
    Role: emp.role
  });

  this.modalService.open(content, {
    backdrop: 'static',
    centered: true
  });
}


deleteEmployee(id: number) {
  if (!confirm('Are you sure you want to delete this employee?')) return;

  this.http.delete(`${this.apiUrl}/${id}`).subscribe({
    next: res => {
      this.formMessage = 'Employee deleted successfully!';
      this.loadEmployees();
    },
    error: err => {
      console.error('Delete failed', err);
      this.formMessage = 'Failed to delete employee. Please try again.';
    }
  });
}


resetForm() {
  this.employeeForm.reset({
    id: 0,
    Role: 'Employee'
  });
}
}