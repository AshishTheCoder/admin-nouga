import { Component, OnInit } from '@angular/core';
declare var $:any;
@Component({
  selector: 'app-transaction-metro-scanning',
  templateUrl: './transaction-metro-scanning.component.html',
  styleUrls: ['./transaction-metro-scanning.component.css']
})
export class TransactionMetroScanningComponent implements OnInit {

  constructor() { }

  ngOnInit() {

    $('#tableWithSearch').DataTable({
      columnDefs: [
        { targets: 'no-sort', orderable: false }
      ]
    });
    $('#check-all').on('click', function(){
      if($(this).is(':checked')){
        $('#tableWithSearch tr td:first-child input[type=checkbox]').prop('checked', true);
      }else{
        $('#tableWithSearch tr td:first-child input[type=checkbox]').prop('checked', false);
      }
    });

  }

}
