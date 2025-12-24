import { Component, OnInit } from '@angular/core';
declare var $:any;
@Component({
  selector: 'app-bussiness-category-management',
  templateUrl: './bussiness-category-management.component.html',
  styleUrls: ['./bussiness-category-management.component.css']
})
export class BussinessCategoryManagementComponent implements OnInit {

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
