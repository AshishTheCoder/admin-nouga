import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewCoachUserMgmtComponent } from './view-coach-user-mgmt.component';

describe('ViewCoachUserMgmtComponent', () => {
  let component: ViewCoachUserMgmtComponent;
  let fixture: ComponentFixture<ViewCoachUserMgmtComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ViewCoachUserMgmtComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ViewCoachUserMgmtComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
