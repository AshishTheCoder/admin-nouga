import { Component, OnInit } from '@angular/core';
declare var $:any;
@Component({
  selector: 'app-utiliity-category-management',
  templateUrl: './utiliity-category-management.component.html',
  styleUrls: ['./utiliity-category-management.component.css']
})
export class UtiliityCategoryManagementComponent implements OnInit {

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
