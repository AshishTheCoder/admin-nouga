import { Component, OnInit } from '@angular/core';
import { UtilsService } from "../../services/utils.services";
import { ApiService } from "../../services/api.services";

declare var $:any;
@Component({
  selector: 'app-bussiness-users-registration-request',
  templateUrl: './bussiness-users-registration-request.component.html',
  styleUrls: ['./bussiness-users-registration-request.component.css']
})
export class BussinessUsersRegistrationRequestComponent implements OnInit {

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
