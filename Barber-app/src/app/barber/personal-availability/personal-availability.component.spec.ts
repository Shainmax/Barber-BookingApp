import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PersonalAvailabilityComponent } from './personal-availability.component';

describe('PersonalAvailabilityComponent', () => {
  let component: PersonalAvailabilityComponent;
  let fixture: ComponentFixture<PersonalAvailabilityComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PersonalAvailabilityComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PersonalAvailabilityComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
