import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { BussinessCategoryManagementComponent } from './bussiness-category-management.component';

describe('BussinessCategoryManagementComponent', () => {
  let component: BussinessCategoryManagementComponent;
  let fixture: ComponentFixture<BussinessCategoryManagementComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ BussinessCategoryManagementComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BussinessCategoryManagementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
