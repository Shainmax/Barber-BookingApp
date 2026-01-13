import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ServiceService } from './service.service';
import { CommonModule } from '@angular/common';
import { NgbModal, NgbModalModule, NgbNavModule } from '@ng-bootstrap/ng-bootstrap';

export interface ServiceModel {
  id: number;
  nm: string;
  rate: number;
}

@Component({
  selector: 'app-services',
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.css'],
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    NgbNavModule,
    NgbModalModule
  ]
})
export class ServicesComponent implements OnInit {

  serviceform!: FormGroup;
  services: ServiceModel[] = [];
  isEditMode = false;
  nav: any;

  constructor(
    private fb: FormBuilder,
    private serviceApi: ServiceService,
    private modalService: NgbModal
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadServices();
  }

  initForm() {
    this.serviceform = this.fb.group({
      id: [0],
      nm: ['', Validators.required],
      rate: [0, [Validators.required, Validators.min(1)]]
    });
  }

  get controle() {
    return this.serviceform.controls;
  }

  loadServices() {
    this.serviceApi.getAll().subscribe({
      next: res => this.services = res,
      error: err => console.error('Error loading services', err)
    });
  }


  onSubmit() {
    if (this.serviceform.invalid) return;

    const serviceData: ServiceModel = {
      ...this.serviceform.value,
      rate: Number(this.serviceform.value.rate || 0)
    };

    if (this.isEditMode) {
      this.serviceApi.update(serviceData).subscribe({
        next: () => {
          this.loadServices();
          this.resetForm();
        },
        error: err => console.error('API Error', err)
      });
    } else {
      this.serviceApi.create(serviceData).subscribe({
        next: () => {
          this.loadServices();
          this.resetForm();
        },
        error: err => console.error('API Error', err)
      });
    }
  }

  deleteService(id: number) {
    if (!confirm('Are you sure you want to delete this service?')) return;

    this.serviceApi.delete(id).subscribe({
      next: () => this.loadServices(),
      error: err => console.error('API Error', err)
    });
  }

  resetForm() {
    this.serviceform.reset({ id: 0, nm: '', rate: 0 });
    this.isEditMode = false;
  }


  openEditModal(content: any, service: ServiceModel) {
    this.isEditMode = true;
    this.serviceform.patchValue({
      id: service.id,
      nm: service.nm,
      rate: service.rate
    });

    this.modalService.open(content, { size: 'md', backdrop: 'static' });
  }
}
