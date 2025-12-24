import { Component, OnInit } from '@angular/core';
declare var $:any;
@Component({
  selector: 'app-accounts',
  templateUrl: './accounts.component.html',
  styleUrls: ['./accounts.component.css']
})
export class AccountsComponent implements OnInit {

  constructor() { }

  ngOnInit() {
      $('#tableWithSearch').DataTable();
      $('#check-all').on('click', function(){
        if($(this).is(':checked')){
          $('#tableWithSearch tr td:first-child input[type=checkbox]').prop('checked', true);
        }else{
          $('#tableWithSearch tr td:first-child input[type=checkbox]').prop('checked', false);
        }
      });
      $("#start_date").datepicker({
        opens: 'bottom',
        autoclose: true
      }).on('changeDate', function(selected){
        var startDate = new Date(selected.date.valueOf());
        $('#end_date').datepicker('setStartDate', startDate);
      });  
    
      $("#end_date").datepicker({
        opens: 'bottom',
        autoclose: true
      }).on('changeDate', function(selected){
          var startDate = new Date(selected.date.valueOf());
          $('#start_date').datepicker('setEndDate', startDate);
      });
  }

}
