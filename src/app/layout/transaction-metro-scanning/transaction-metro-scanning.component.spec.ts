import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { TransactionMetroScanningComponent } from './transaction-metro-scanning.component';

describe('TransactionMetroScanningComponent', () => {
  let component: TransactionMetroScanningComponent;
  let fixture: ComponentFixture<TransactionMetroScanningComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TransactionMetroScanningComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TransactionMetroScanningComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
