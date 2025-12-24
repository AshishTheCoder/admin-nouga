import { Component, OnInit } from '@angular/core';
import { UtilsService } from "../../services/utils.services";
import { ApiService } from "../../services/api.services";
import {environment} from "../../../environments/environment"
declare var $:any;
@Component({
  selector: 'app-bussiness-user-management',
  templateUrl: './bussiness-user-management.component.html',
  styleUrls: ['./bussiness-user-management.component.css']
})
export class BussinessUserManagementComponent implements OnInit {

  constructor(private utils:UtilsService,private services:ApiService) { }
  userList;
  baseUrl = environment.baseUrl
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

