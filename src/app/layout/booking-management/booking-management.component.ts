import { Component, OnInit, ViewChild } from '@angular/core';
import {MatPaginator} from '@angular/material/paginator';
import {MatTableDataSource} from '@angular/material/table';
import { UtilsService } from "../../services/utils.services";
import { ApiService } from "../../services/api.services";
import { Lightbox } from 'ngx-lightbox';

declare var $:any;

@Component({
  selector: 'app-booking-management',
  templateUrl: './booking-management.component.html',
  styleUrls: ['./booking-management.component.css']
})
export class BookingManagementComponent implements OnInit {
  dataSource; 
  // = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
  @ViewChild(MatPaginator, {static: true}) paginator: MatPaginator;

  displayedColumns: string[] = ['sno','id', 'name','studentname','coursename',  'image', 'date', 'charges','status', 'action'];
  public imagePath;
  public imagePath1;
  private _album:any = [];
  _albums:any = []
  studentImg;
  coachImg;
  courseImg;
  imgIndex = 0;
  editImgURL: any;
  addImgURL: any;
  bookingList;
  bookingData;
  constructor(private utils:UtilsService,private services:ApiService,private _lightbox: Lightbox) { }

  ngOnInit() {
    this.getBookings()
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

  getBookings(){
    this.services.getBookings(7)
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
  viewBooking(element){
    debugger
    this.bookingData = element
    this.studentImg = element.studentId.profileImage !='N/A' ? element.studentId.profileImage : 'assets/img/bc.jpg';
    this.coachImg = element.coachId.profileImage !='N/A' ? element.coachId.profileImage : 'assets/img/bc.jpg';
    this.courseImg = element.courseId.image !='N/A' ? element.courseId.image : 'assets/img/bc.jpg';
  }
  deleteBooking(){
    this.services.deleteBooking(this.bookingData._id)
    .subscribe(data=>{
      debugger
     this.getBookings()
     $('#delete-modal').modal('hide');
     this.utils.alert('success',data['message'])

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

  open(image): void {
    // open lightbox
     
      const src = image;
      let index = this.imgIndex
      // const caption = 'Image ' + i + ' caption here';
      // const thumb = 'demo/img/image' + i + '-thumb.jpg';
      const album = {
         src: src,
        //  caption: caption,
        //  thumb: thumb
      };
 
      this._albums.push(album);
      this.imgIndex += 1;
      this._lightbox.open(this._albums, index);
  }
 
  close(): void {
    // close lightbox programmatically
    this._lightbox.close();
  }
}
export interface PeriodicElement {
  id:string;
  name:string;
  payment:string;
  date:string;
  charges:string;
  status:string;
}

const ELEMENT_DATA: PeriodicElement[] = [
  {id:'#1234', name:'Lorem Ipsum', payment: '$400', date:'05/06/2020',charges:'$500', status:'Active'},
  {id:'#1234', name:'Lorem Ipsum', payment: '$400', date:'05/06/2020',charges:'$500', status:'In Active'},
  {id:'#1234', name:'Lorem Ipsum', payment: '$400', date:'05/06/2020',charges:'$500', status:'Active'},
];