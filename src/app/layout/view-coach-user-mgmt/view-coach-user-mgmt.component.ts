import { Component, OnInit, ViewChild } from '@angular/core';
import {MatPaginator} from '@angular/material/paginator';
import {MatTableDataSource} from '@angular/material/table';
import { UtilsService } from "../../services/utils.services";
import {FormControl, FormGroup} from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from "../../services/api.services";

declare var $:any;

@Component({
  selector: 'app-view-coach-user-mgmt',
  templateUrl: './view-coach-user-mgmt.component.html',
  styleUrls: ['./view-coach-user-mgmt.component.css']
})
export class ViewCoachUserMgmtComponent implements OnInit {
  dataSource; 
  // = new MatTableDataSource<PeriodicElement >(ELEMENT_DATA);
  dataSource1 = new MatTableDataSource<RequestedElement>(ELEMENT_DATA1);
  @ViewChild(MatPaginator, {static: true}) paginator: MatPaginator;
  filterForm = new FormGroup({
    fromDate: new FormControl(),
    toDate: new FormControl(),
  });
  
  get fromDate() { return this.filterForm.get('fromDate'); }
  get toDate() { return this.filterForm.get('toDate'); }
  bookings:any = [];
  id;
  displayedColumns: string[] = ['sno', 'subject',  'requested',  'student', 'amount', 'payment','booking','action'];
  displayedColumns1: string[] = ['sno', 'subject',  'requested',  'student', 'amount', 'payment','booking','action'];
  constructor(private utils:UtilsService,private services:ApiService,private route: ActivatedRoute) { }

  ngOnInit() {
    $("#start_date, #start_date1").datepicker({
      opens: 'bottom',
      autoclose: true,
      format: 'dd/mm/yyyy',
    }).on('changeDate', function (selected) {
      var startDate = new Date(selected.date.valueOf());
      $('#end_date').datepicker('setStartDate', startDate);
    });

    $("#end_date").datepicker({
      opens: 'bottom',
      autoclose: true
    }).on('changeDate', function (selected) {
      var startDate = new Date(selected.date.valueOf());
      $('#start_date, #start_date1').datepicker('setEndDate', startDate);
    });
    // console.log(JSON.parse(this.utils.get('coachBookings'))['bookings']);
    this.route.queryParams.subscribe(data=>{
    this.id = data.id  
    })
    debugger
    this.getMentorBookingsList(this.id)  
  }
  getMentorBookingsList(id){
    // this.bookings = JSON.parse(this.utils.get('coachBookings'))['bookings']
    // bookings = bookings.filter(data=>{
    //   return  data.bookingStatus != 0
    // })
    // this.services.getMentorBookingsList(id)
    this.services.userBookingMentorList(id)
    .subscribe(data=>{
      debugger
      this.bookings = data['data'] ? data['data'][0].bookings : [];
      this.dataSource = new MatTableDataSource(this.bookings);
      this.dataSource.paginator = this.paginator;
      debugger      
    },error=>{
        console.log(error);
        // this.util.alert('error',error.error.message)
      })

  }
  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }
  changeValue(){
    this.getMentorBookingsList(this.id)  

  }
  getDateRange(value) {
    // getting date from calendar
    const fromDate = value.fromDate
    const toDate = value.toDate
    console.log(fromDate, toDate);
    debugger
    
    const tempData = this.bookings;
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
}
export interface PeriodicElement {
  sno:string;
  subject:string;
  requested:string;
  student:string;
  amount:string;
  payment:string;
  booking:string;
}

const ELEMENT_DATA: PeriodicElement[] = [
  {sno:'1', subject:'Life', requested: '12th Aug 2019', student: 'Charlie', amount:'$10', payment:'Pending',booking:'Pending'},
  {sno:'2', subject:'Life', requested: '12th Aug 2019', student: 'Charlie', amount:'$10', payment:'Pending',booking:'Pending'},
  {sno:'3', subject:'Life', requested: '12th Aug 2019', student: 'Charlie', amount:'$10', payment:'Pending',booking:'Pending'},
];
export interface RequestedElement {
  sno:string;
  subject:string;
  requested:string;
  student:string;
  amount:string;
  payment:string;
  booking:string;
}

const ELEMENT_DATA1: RequestedElement[] = [
  {sno:'1', subject:'Life', requested: '12th Aug 2019', student: 'Charlie', amount:'$10', payment:'Pending',booking:'Pending'},
  {sno:'2', subject:'Life', requested: '12th Aug 2019', student: 'Charlie', amount:'$10', payment:'Pending',booking:'Pending'},
  {sno:'3', subject:'Life', requested: '12th Aug 2019', student: 'Charlie', amount:'$10', payment:'Pending',booking:'Pending'},
];
