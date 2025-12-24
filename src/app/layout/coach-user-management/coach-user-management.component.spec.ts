import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CoachUserManagementComponent } from './coach-user-management.component';

describe('CoachUserManagementComponent', () => {
  let component: CoachUserManagementComponent;
  let fixture: ComponentFixture<CoachUserManagementComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CoachUserManagementComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CoachUserManagementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
