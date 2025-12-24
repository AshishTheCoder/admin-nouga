import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { BussinessUsersRegistrationRequestComponent } from './bussiness-users-registration-request.component';

describe('BussinessUsersRegistrationRequestComponent', () => {
  let component: BussinessUsersRegistrationRequestComponent;
  let fixture: ComponentFixture<BussinessUsersRegistrationRequestComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ BussinessUsersRegistrationRequestComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BussinessUsersRegistrationRequestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
