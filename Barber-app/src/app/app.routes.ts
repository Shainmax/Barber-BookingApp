import { Routes } from '@angular/router';
import { LoginAppComponent } from './login-app/login-app.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { DashboardLayoutComponent } from './layout/dashboard-layout/dashboard-layout.component';
import { CustomerComponent } from './customer/customer.component';
import { DailyScheduleComponent } from './barber/daily-schedule/daily-schedule.component';
import { AppointmentDetailsComponent } from './barber/appointment-details/appointment-details.component';
import { StatusToggleComponent } from './barber/status-toggle/status-toggle.component';
import { PersonalAvailabilityComponent } from './barber/personal-availability/personal-availability.component';
import { BarberComponent } from './barber/barber.component';
import { BookingHistoryComponent } from './customer/booking-history/booking-history.component';
import { CancelComponent } from './customer/cancel/cancel.component';
import { NotificationsComponent } from './customer/notifications/notifications.component';
import { RescheduleComponent } from './customer/reschedule/reschedule.component';
import { ServicesComponent } from './dashboard/services/services.component';
import { EmployeesComponent } from './dashboard/employees/employees.component';


export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginAppComponent },

  {
    path: '',
    component: DashboardLayoutComponent,
    children: [
      { path: 'dashboard', component: DashboardComponent },
      { path: 'dashboard/service', component: ServicesComponent },
      { path: 'dashboard/employees', component: EmployeesComponent },
         

        //CUSTOMER ROUTES
       {path:'customer',component:CustomerComponent},
       {path:'customer/booking-history',component:BookingHistoryComponent},
        {path:'customer/cancel',component:CancelComponent},
        {path:'customer/notifications',component:NotificationsComponent},
        {path:'customer/services',component:ServicesComponent},
        {path:'customer/reschedule',component:RescheduleComponent},
         // 🔵 BARBER ROUTES
       {path:'barber',component:BarberComponent},
      { path: 'barber/daily-schedule', component: DailyScheduleComponent },
      { path: 'barber/appointments', component: AppointmentDetailsComponent },
      { path: 'barber/status', component: StatusToggleComponent },
      { path: 'barber/availability', component: PersonalAvailabilityComponent }
       
    ]
  },

 
];
    