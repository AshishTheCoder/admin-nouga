import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { TransactionUtilityBillComponent } from './transaction-utility-bill.component';

describe('TransactionUtilityBillComponent', () => {
  let component: TransactionUtilityBillComponent;
  let fixture: ComponentFixture<TransactionUtilityBillComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TransactionUtilityBillComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TransactionUtilityBillComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
