import { Component, OnInit, ViewChild } from '@angular/core';
import {MatPaginator} from '@angular/material/paginator';
import {MatTableDataSource} from '@angular/material/table';
import { UtilsService } from "../../services/utils.services";
import { ApiService } from "../../services/api.services";
import { Lightbox } from 'ngx-lightbox';

declare var $:any;

@Component({
  selector: 'app-session-management',
  templateUrl: './session-management.component.html',
  styleUrls: ['./session-management.component.css']
})
export class SessionManagementComponent implements OnInit {
  dataSource;
  //  = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
  @ViewChild(MatPaginator, {static: true}) paginator: MatPaginator;

  displayedColumns: string[] = ['id', 'name',  'image', 'email', 'mobile', 'action'];
  public imagePath;
  public imagePath1;
  editImgURL: any;
  addImgURL: any;
  imgIndex = 0;
  _albums:any = []
  studentList
  sessionData;
  constructor(private utils:UtilsService,private services:ApiService,private _lightbox: Lightbox) { }

  ngOnInit() {
    this.getStudentsSession()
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
  getStudentsSession(){
    this.services.getStudentsSession()
    .subscribe(data=>{
      debugger
      this.studentList = data['data']
      this.dataSource = new MatTableDataSource(data['data'])
      this.dataSource.paginator = this.paginator;
    },error=>{
        console.log(error);
        // this.util.alert('error',error.error.message)
      })
  
  }
  viewSessions(element){
    this.sessionData = element.bookings
    debugger;
  }
  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }
  open(image): void {
    // open lightbox
     
      const src = (image != "N/A")?image:'assets/img/bc.jpg';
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
  email:string;
  mobile:string;
}

const ELEMENT_DATA: PeriodicElement[] = [
  {id:'#1234', name:'Lorem Ipsum', email: 'xyz@gmail.com', mobile:'+91-9876787767'},
  {id:'#1234', name:'Lorem Ipsum', email: 'xyz@gmail.com', mobile:'+91-9876787767'},
  {id:'#1234', name:'Lorem Ipsum', email: 'xyz@gmail.com', mobile:'+91-9876787767'},
];