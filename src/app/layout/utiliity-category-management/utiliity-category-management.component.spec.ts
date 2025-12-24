import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { UtiliityCategoryManagementComponent } from './utiliity-category-management.component';

describe('UtiliityCategoryManagementComponent', () => {
  let component: UtiliityCategoryManagementComponent;
  let fixture: ComponentFixture<UtiliityCategoryManagementComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ UtiliityCategoryManagementComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(UtiliityCategoryManagementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
