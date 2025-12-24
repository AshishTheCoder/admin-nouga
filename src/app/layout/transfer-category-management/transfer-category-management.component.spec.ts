import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { TransferCategoryManagementComponent } from './transfer-category-management.component';

describe('TransferCategoryManagementComponent', () => {
  let component: TransferCategoryManagementComponent;
  let fixture: ComponentFixture<TransferCategoryManagementComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TransferCategoryManagementComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TransferCategoryManagementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
