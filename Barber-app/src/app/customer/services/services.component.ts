import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';

/* ✅ Strongly typed interface */
interface SalonService {
  name: string;
  price: number;
}
@Component({
  selector: 'app-services',
  imports: [CommonModule,ReactiveFormsModule],
  standalone: true,
  templateUrl: './services.component.html',
  styleUrl: './services.component.css'
})
export class ServicesComponent {
serviceForm: FormGroup;
  selectedPrice: number | null = null;

  constructor(private fb: FormBuilder) {
    this.serviceForm = this.fb.group({
      category: [''],
      service: ['']
    });

    // 🔹 Listen to service selection change
    this.serviceForm.get('service')?.valueChanges.subscribe(serviceName => {
      this.updatePrice(serviceName);
    });
  }

  /* 🔹 Services data */
  menServices: SalonService[] = [
    { name: 'Hair Cut', price: 200 },
    { name: 'Beard Trim', price: 150 },
    { name: 'Facial', price: 300 }
  ];

  womenServices: SalonService[] = [
    { name: 'Hair Cut', price: 400 },
    { name: 'Hair Spa', price: 800 },
    { name: 'Facial', price: 600 }
  ];

  weddingServices: SalonService[] = [
    { name: 'Groom Package', price: 5000 },
    { name: 'Bride Package', price: 10000 },
    { name: 'Bride & Groom Package', price: 14000 }
  ];

  /* 🔹 Get selected category */
  get selectedCategory(): string {
    return this.serviceForm.get('category')?.value;
  }

  /* 🔹 Return services based on category */
  getServicesByCategory(category: string): SalonService[] {
    switch (category) {
      case 'men':
        return this.menServices;
      case 'women':
        return this.womenServices;
      case 'wedding':
        return this.weddingServices;
      default:
        return [];
    }
  }

  /* 🔹 Update price when service is selected */
  updatePrice(serviceName: string): void {
    const services: SalonService[] =
      this.getServicesByCategory(this.selectedCategory);

    const selectedService = services.find(s => s.name === serviceName);
    this.selectedPrice = selectedService ? selectedService.price : null;
  }

  /* 🔹 Submit */
  submit(): void {
    console.log('Selected Data:', {
      category: this.selectedCategory,
      service: this.serviceForm.value.service,
      price: this.selectedPrice
    });
  }
}
