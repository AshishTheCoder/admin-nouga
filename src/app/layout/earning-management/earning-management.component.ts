import { Component, OnInit, ViewChild } from '@angular/core';
import {MatPaginator} from '@angular/material/paginator';
import {MatTableDataSource} from '@angular/material/table';
import {FormControl, FormGroup} from '@angular/forms';
import { UtilsService } from "../../services/utils.services";
import { ApiService } from "../../services/api.services";
declare var $:any;

@Component({
  selector: 'app-earning-management',
  templateUrl: './earning-management.component.html',
  styleUrls: ['./earning-management.component.css']
})
export class EarningManagementComponent implements OnInit {
  dataSource; 
  // = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
  @ViewChild(MatPaginator, {static: true}) paginator: MatPaginator;

  displayedColumns: string[] = ['sno','id', 'name','studentname','coursename',  'image', 'date', 'charges','earning'];

  public imagePath;
  public imagePath1;
  editImgURL: any;
  addImgURL: any;
  bookingList;
  bookingData;
  constructor(private utils:UtilsService,private services:ApiService) { }
  filterForm = new FormGroup({
    fromDate: new FormControl(),
    toDate: new FormControl(),
  });
  get fromDate() { return this.filterForm.get('fromDate'); }
  get toDate() { return this.filterForm.get('toDate'); }

  ngOnInit() {
    this.getBookings()
  }
  getBookings(){
    this.services.getBookings(2)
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

single = new Array();
  singleFiles(event) {
    this.single = [];
    var singleFiles = event.target.files;
    if (singleFiles) {
      for (var file of singleFiles) {
        var singleReader = new FileReader();
        singleReader.onload = (e:any) => {
          this.single.push(e.target.result);
          $(event.target).closest('.img-box').find('.imagefile').attr('src', e.target.result)          
        }
        singleReader.readAsDataURL(file);
      }
    }
  }
}
export interface PeriodicElement {
  sno:string;
  requested:string;
  booking:string;
  subject:string;
  mentor:string;
  status:string;
}

const ELEMENT_DATA: PeriodicElement[] = [
  {sno:'1', requested:'23rd aug 2019', booking:'#2345', subject:'Life', mentor:'John', status:'Completed'},
  {sno:'2', requested:'23rd aug 2019', booking:'#3445', subject:'Life', mentor:'John', status:'In Completed'},
  {sno:'3', requested:'23rd aug 2019', booking:'#3545', subject:'Life', mentor:'John', status:'Completed'},
];