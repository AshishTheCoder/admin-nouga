import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { BussinessUserManagementComponent } from './bussiness-user-management.component';

describe('BussinessUserManagementComponent', () => {
  let component: BussinessUserManagementComponent;
  let fixture: ComponentFixture<BussinessUserManagementComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ BussinessUserManagementComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BussinessUserManagementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
