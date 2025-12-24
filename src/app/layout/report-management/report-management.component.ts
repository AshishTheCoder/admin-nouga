import { Component, OnInit, ViewChild } from '@angular/core';
import {MatPaginator} from '@angular/material/paginator';
import {MatTableDataSource} from '@angular/material/table';
import {FormControl, FormGroup} from '@angular/forms';
import { UtilsService } from "../../services/utils.services";
import { ApiService } from "../../services/api.services";
import { ExportAsService, ExportAsConfig } from 'ngx-export-as';
declare var $:any;

@Component({
  selector: 'app-report-management',
  templateUrl: './report-management.component.html',
  styleUrls: ['./report-management.component.css']
})
export class ReportManagementComponent implements OnInit {
  dataSource; 
  // = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
  @ViewChild(MatPaginator, {static: true}) paginator: MatPaginator;
  displayedColumns: string[] = ['sno','id', 'name','studentname','coursename',  'image', 'date', 'charges','status'];
  public imagePath;
  public imagePath1;
  editImgURL: any;
  addImgURL: any;
  tableId = 'bookingTable'
  exportAsConfig: ExportAsConfig = {
    type: 'xlsx', // the type you want to download
    elementId: this.tableId, // the id of html/table element
  }

  constructor(private utils:UtilsService,private services:ApiService,private exportAsService: ExportAsService) { }
  filterForm = new FormGroup({
    fromDate: new FormControl(''),
    toDate: new FormControl(''),
  });
  isSelected = '-1'
  get fromDate() { return this.filterForm.get('fromDate'); }
  get toDate() { return this.filterForm.get('toDate'); }
  ngOnInit() {
    this.getBookings(7)

  }
  bookingList;
  getBookings(key){
    this.services.getBookings(key)
    .subscribe(data=>{
      debugger
      this.bookingList = data['data']
      this.dataSource = new MatTableDataSource(data['data'])
      this.dataSource.paginator = this.paginator;
    },error=>{
        console.log(error);
        // this.util.alert('error',error.error.message)
      })
  
  }
  typeOfBooking($event){
    this.getBookings($event.target.value)
  }
  getDateRange(value) {
    // getting date from calendar
    this.isSelected = '-1';
    $('#sel1').val('-1')
    const fromDate = value.fromDate
    const toDate = value.toDate
    console.log(fromDate, toDate);
    debugger
    const tempData = this.bookingList;
    let selectedItems = [];
    if(fromDate !== '' && toDate !== '') {
              tempData.forEach((item, index) => {
            if (this.utils.dateFormat(item.slotDate) >= this.utils.dateFormat(fromDate) && this.utils.dateFormat(item.slotDate) <= this.utils.dateFormat(toDate)) {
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
  getFilterData(event){
    debugger
    this.filterForm.patchValue({
      fromDate:'',
      toDate:''
    })
    let fromDate,toDate, key = event.target.value
    const tempData = this.bookingList;
    let selectedItems = tempData.filter(item => {
      if(key == 0)
      return this.utils.dateFormat(item.slotDate) >= this.utils.dateFormat(new Date())
      else if(key == 1){
        fromDate = new Date((new Date().getTime() - (7 * 24 * 60 * 60 * 1000)));
        toDate = new Date(); 
        return this.utils.dateFormat(item.slotDate) >= this.utils.dateFormat(fromDate) && this.utils.dateFormat(item.slotDate) <= this.utils.dateFormat(toDate) ;
      }else if(key == 2){
        fromDate = new Date(new Date().getFullYear(),new Date().getMonth(),1)
        toDate = new Date()
      return this.utils.dateFormat(item.slotDate) >= this.utils.dateFormat(fromDate) && this.utils.dateFormat(item.slotDate) <= this.utils.dateFormat(toDate) ;
               
      }else
      return this.bookingList

  }); 

  this.dataSource = new MatTableDataSource(selectedItems);
  this.dataSource.paginator = this.paginator;

  }
  searchedData = []
  applyFilter(filterValue:string) {
    debugger
    this.searchedData = []

    // const filterValue = (event.target as HTMLInputElement).value;
    // this.dataSource.filter = filterValue.trim().toLocaleLowerCase();
    for(let i = 0; i <= this.bookingList.length; i++ ){
      for(let key in this.bookingList[i]){
        if(typeof(this.bookingList[i][key]) == 'object'){
        let result = this.searchInObject(this.bookingList[i][key],filterValue)
        console.log(this.searchedData,'this.searchedData',result)
        if(result){
          this.searchedData.push(this.bookingList[i])
          break;
        }
      }else if(typeof(this.bookingList[i][key]) == 'string'){

        // this.dataSource.filter = filterValue.trim().toLowerCase();
        ((this.bookingList[i][key].toLowerCase()).indexOf(filterValue.toLowerCase()) > -1) ?
        this.searchedData.push(this.bookingList[i]):''
        
        }
      }
    }
    console.log(this.searchedData,'this.searchedData11')

    debugger
    setTimeout(() => {
      this.dataSource = new MatTableDataSource(this.searchedData);
      this.dataSource.paginator = this.paginator;
      debugger
    }, 1000);    
  }
  searchInObject(json,filterValue){
    debugger
    for(let key in json ){
        console.log(key,'key',typeof(key)=='string');
        
        if(json.hasOwnProperty(key) && typeof(json[key])=='string'  && (json[key].toLowerCase()).indexOf(filterValue.toLowerCase()) > -1 ){
            // this.searchedData.push(json);  
            return true
        }
      }
      return false
      // console.log(this.searchedData,'this.searchedData') 
      // return this.searchedData
  }
  export() {
    // download the file using old school javascript method
    this.exportAsService.save(this.exportAsConfig, 'My File Name').subscribe(() => {
      // save started
    });
    // // get the data as base64 or json object for json type - this will be helpful in ionic or SSR
    // this.exportAsService.get(this.config).subscribe(content => {
    //   console.log(content);
    // });
  }
}
export interface PeriodicElement {
  sno:string;
  statistic:string;
  date:string;
  value:string;
}

const ELEMENT_DATA: PeriodicElement[] = [
  {sno:'1', statistic:'Total Users', date:'dd/mm/yyyy', value:'2000'},
  {sno:'2', statistic:'Total Users', date:'dd/mm/yyyy', value:'2000'},
  {sno:'3', statistic:'Total Users', date:'dd/mm/yyyy', value:'2000'},
];