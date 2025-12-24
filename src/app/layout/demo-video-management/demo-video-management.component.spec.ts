import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DemoVideoManagementComponent } from './demo-video-management.component';

describe('DemoVideoManagementComponent', () => {
  let component: DemoVideoManagementComponent;
  let fixture: ComponentFixture<DemoVideoManagementComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DemoVideoManagementComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DemoVideoManagementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
