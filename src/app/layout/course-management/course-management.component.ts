import { Component, OnInit, ViewChild } from '@angular/core';
import {MatPaginator} from '@angular/material/paginator';
import {MatTableDataSource} from '@angular/material/table';
import { UtilsService } from "../../services/utils.services";
import { ApiService } from "../../services/api.services";
import {environment} from "../../../environments/environment"
import {NgForm} from '@angular/forms';

import * as moment from 'moment';
declare var $:any;


@Component({
  selector: 'app-course-management',
  templateUrl: './course-management.component.html',
  styleUrls: ['./course-management.component.css']
})
export class CourseManagementComponent implements OnInit {
  dataSource;
  editModel;
  subCourseList;
  imgMsg = '';
  @ViewChild(MatPaginator, {static: true}) paginator: MatPaginator;
  @ViewChild(NgForm, {static: true}) f: NgForm;
  @ViewChild(NgForm, {static: true}) edit: NgForm;

  displayedColumns: string[] = ['id', 'title',  'description', 'image', 'action'];

  constructor(private utils:UtilsService,private services:ApiService) { }
  courseList;
  model: any = {};
  courseData
  baseUrl = environment.baseUrl

  public profileImgPath;
  profileImgURL: any;
  image = '-1';
  key:any = false;
  ngOnInit() {
    this.getCourseList()
  }
  getKey(key){
    debugger
    $('#view').modal('hide');
    this.key = key
  }
  single = new Array();
  singleFiles(event) {
    this.single = [];
    this.imgMsg = ''
    var singleFiles = event.target.files;
    this.image = event.target.files[0];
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

  getCourseList(){
    debugger
    this.services.courseList()
    .subscribe(data=>{
      debugger
        this.courseList = data['data'];
        this.dataSource = new MatTableDataSource(data['data'])
        this.dataSource.paginator = this.paginator;
        // this.dataSource.sort = this.sort;
        // this.length = this.courseList.length
      },error=>{
        console.log(error);
        // this.util.alert('error',error.error.message)
      })
  }
    getSubCourseList(element){
    this.courseData = element
    // this.services.subCourseList(element._id)
    // .subscribe(data=>{
    //   debugger
    //   this.subCourseList = data['data']
    //   },error=>{
    //     console.log(error);
    //     // this.util.alert('error',error.error.message)
    //   })
  }

  addCourse(f:NgForm){
    debugger
    $('#view').modal('hide');
    
    if(this.image == '-1' && !this.key){
      this.imgMsg = 'Please upload image.'
      return
    }
    let dataToSend = new FormData();
    dataToSend.append('title',this.model.title)
    dataToSend.append('description',this.model.description)
    dataToSend.append('arabicTitle',this.model.arabicTitle)
    dataToSend.append('arabicDescription',this.model.arabicDescription)
    dataToSend.append('courseId',(this.courseData ? this.courseData._id: null))
    dataToSend.append('image',this.image)
    dataToSend.append('isSubCourse',this.key)
    
    this.services.addCourse(dataToSend)
    .subscribe(data=>{
      debugger
      this.getCourseList();
      $('#addCourse').modal('hide')
      this.utils.alert('success',data['message'])
      this.reset(f)    
    },error=>{
        console.log(error);
        // this.util.alert('error',error.error.message)
      })
  }
  updateCourse(f:NgForm){
    debugger

    let dataToSend = new FormData();
    dataToSend.append('title',this.model.title)
    dataToSend.append('description',this.model.description)
    dataToSend.append('arabicTitle',this.model.arabicTitle)
    dataToSend.append('arabicDescription',this.model.arabicDescription)
    dataToSend.append('image',this.image)
    dataToSend.append('isSubCourse',this.key)
    this.services.updateCourse(this.courseData._id, dataToSend)
    .subscribe(data=>{
      debugger
      this.getCourseList();
      $('#edit').modal('hide')
      this.utils.alert('success',data['message'])
      this.reset(f)    
    },error=>{
        console.log(error);
        // this.util.alert('error',error.error.message)
      })
  }
  deleteCourse(){
    debugger
    this.services.deleteCourse(this.courseData._id)
    .subscribe(data=>{
      debugger
      this.getCourseList();
      $('#delete-modal').modal('hide')
      this.utils.alert('success',data['message'])
    },error=>{
        console.log(error);
        // this.util.alert('error',error.error.message)
      })
  }
  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }
  reset(f:NgForm){
    this.model = {}
    f.resetForm();
    $('.imagefile').attr('src','assets/img/pages_hero.jpg')
    
  }
  viewUser(element,key){
    console.log(this.key,'key');
    $('#view').modal('hide');

    this.key = key
    debugger
    this.courseData = element;
    this.model = element
  }
  
}
export interface PeriodicElement {
  id:string;
  title:string;
  description:string;
}

const ELEMENT_DATA: PeriodicElement[] = [
  {id:'#1234', title:'Lorem Ipsum', description: 'Lorem Ipsum',},
  {id:'#1234', title:'Lorem Ipsum', description: 'Lorem Ipsum',},
  {id:'#1234', title:'Lorem Ipsum', description: 'Lorem Ipsum',},
];