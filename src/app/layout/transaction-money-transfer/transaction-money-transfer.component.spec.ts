import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { TransactionMoneyTransferComponent } from './transaction-money-transfer.component';

describe('TransactionMoneyTransferComponent', () => {
  let component: TransactionMoneyTransferComponent;
  let fixture: ComponentFixture<TransactionMoneyTransferComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TransactionMoneyTransferComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TransactionMoneyTransferComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
