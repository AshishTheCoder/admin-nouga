import { Component, OnInit, ViewChild } from '@angular/core';
import {MatPaginator} from '@angular/material/paginator';
import {MatTableDataSource} from '@angular/material/table';
import { UtilsService } from "../../services/utils.services";
import { ApiService } from "../../services/api.services";
import {environment} from "../../../environments/environment"
import * as moment from 'moment';
import {FormControl, FormGroup} from '@angular/forms';
declare var $:any;

@Component({
    selector: 'app-user-management',
    templateUrl: './user-management.component.html',
    styleUrls: ['./user-management.component.css']
  })
  export class UserManagementComponent implements OnInit {
    dataSource 
    @ViewChild(MatPaginator, {static: true}) paginator: MatPaginator;
  
    displayedColumns: string[] = ['sno', 'jdate',  'name',  'email', 'number', 'action'];
    displayedColumns1: string[] = ['sno', 'jdate',  'name',  'email', 'number', 'action'];
  
    constructor(private utils:UtilsService,private services:ApiService) { }
    userList;
    baseUrl = environment.baseUrl
  userData;
  key;
  filterForm = new FormGroup({
    fromDate: new FormControl(),
    toDate: new FormControl(),
  });
  
  get fromDate() { return this.filterForm.get('fromDate'); }
  get toDate() { return this.filterForm.get('toDate'); }
  
  
  ngOnInit() {
    this.getUserList(0)

    // this.dataSource.paginator = this.paginator;
  }
  getUserList(key){
    debugger
    this.services.userList(key)
    .subscribe(data=>{
      debugger
      this.userList = data['data'];
      setTimeout(() => {
        this.dataSource = new MatTableDataSource(data['data'])
        this.dataSource.paginator = this.paginator;
        // this.dataSource.sort = this.sort;
        // this.length = this.userList.length
      }, 1500);
      },error=>{
        console.log(error);
        // this.util.alert('error',error.error.message)
      })
  }
  viewUser(element,key){
    this.userData = element,
    this.key = key
  }
    applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }
  toggleBolcking(){
    this.services.toogleUserStatus(this.userData._id,{is_blocked:this.key})
    .subscribe(data=>{
      debugger
     this.getUserList(0)
     if(this.key == 1) 
     $('#block-modal').modal('hide');
     else 
     $('#unblock-modal').modal('hide');
     this.utils.alert('success',data['message'])
     
      },error=>{
        console.log(error);
        // this.util.alert('error',error.error.message)
      })
  }
  deleteUser(){
    this.services.deleteUser(this.userData._id)
    .subscribe(data=>{
      debugger
     this.getUserList(0)
     $('#delete-modal').modal('hide');
     this.utils.alert('success',data['message'])

      },error=>{
        console.log(error);
        // this.util.alert('error',error.error.message)
      })
  }
  getDateRange(value) {
    // getting date from calendar
    const fromDate = value.fromDate
    const toDate = value.toDate
    console.log(fromDate, toDate);
    debugger
    const tempData = this.userList;
    let selectedItems = [];
    if(fromDate !== '' && toDate !== '') {
              tempData.forEach((item, index) => {
            if (this.utils.dateFormat(item.createdAt) >= this.utils.dateFormat(fromDate) && this.utils.dateFormat(item.createdAt) <= this.utils.dateFormat(toDate)) {
                  selectedItems.push(item);
            }
        }); 

        this.dataSource = new MatTableDataSource(selectedItems);
        this.dataSource.paginator = this.paginator;
    }
    else{
    this.utils.alert('warn',"Please select from and to date.")
  }
  }

  changeValue(){
    this.getUserList(0)
  }
}
export interface PeriodicElement {
  sno:string;
  jdate:string;
  name:string;
  email:string;
  number:string;
}

const ELEMENT_DATA: PeriodicElement[] = [
  {sno:'1', jdate:'23rd August 2020', name: 'Charlie',   email: 'xyz@gmail.com', number:'9876879887'},
  {sno:'2', jdate:'23rd August 2020', name: 'Charlie',   email: 'xyz@gmail.com', number:'9876879887'},
  {sno:'3', jdate:'23rd August 2020', name: 'Charlie',   email: 'xyz@gmail.com', number:'9876879887'},
];