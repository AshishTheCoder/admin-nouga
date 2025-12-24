import { Component, OnInit, ViewChild } from '@angular/core';
import {MatPaginator} from '@angular/material/paginator';
import {MatTableDataSource} from '@angular/material/table';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UtilsService } from "../../services/utils.services";
import { ApiService } from "../../services/api.services";
import { Lightbox } from 'ngx-lightbox';

declare var $:any;

@Component({
  selector: 'app-post-management',
  templateUrl: './post-management.component.html',
  styleUrls: ['./post-management.component.css']
})
export class PostManagementComponent implements OnInit {
  dataSource 
  // = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
  @ViewChild(MatPaginator, {static: true}) paginator: MatPaginator;
  postForm: FormGroup;
  submitted = false;
  displayedColumns: string[] = ['id', 'title',  'image', 'description', 'action'];
  public imagePath;
  public imagePath1;
  editImgURL: any;
  postImage: any;
  postList;
  postData;
  imgIndex = 0;
  _albums:any = []

  constructor(private formBuilder: FormBuilder,private utils:UtilsService,private services:ApiService,private _lightbox: Lightbox) { }

  ngOnInit() {
    this.postForm = this.formBuilder.group({
      postTitle: ['', [Validators.required,,Validators.maxLength(50)]],
      postDescription: ['', [Validators.required,Validators.maxLength(400)]],
  });
  this.getPostList()  
}
  single = new Array();
  singleFiles(event) {
    this.single = [];
    var singleFiles = event.target.files;
    this.postImage = event.target.files[0];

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
  get f() { return this.postForm.controls; }
  getPostList(){
    debugger
    this.services.getPostList()
    .subscribe(data=>{
      debugger
        this.postList = data['data'];
        this.dataSource = new MatTableDataSource(data['data'])
        this.dataSource.paginator = this.paginator;
        // this.dataSource.sort = this.sort;
        // this.length = this.courseList.length
      },error=>{
        console.log(error);
        // this.util.alert('error',error.error.message)
      })
  }

  onSubmit() {
    this.submitted = true;
    console.log(!this.postImage,'postImage');
    
    // stop here if form is invalid
    if (this.postForm.invalid || !this.postImage) {
      this.postImage = -1  
      return;
    }
    let dataToSend = new FormData();
    dataToSend.append('postTitle',this.postForm.value.postTitle)
    dataToSend.append('postDescription',this.postForm.value.postDescription)
    dataToSend.append('postImage',this.postImage)
    
    this.services.addPost(dataToSend)
    .subscribe(data=>{
      debugger
      this.getPostList();
      $('#add').modal('hide')
      this.utils.alert('success',data['message'])
      this.reset()    
    },error=>{
        console.log(error);
        // this.util.alert('error',error.error.message)
      })

  }
  viewPost(element,id){
    this.postData = element;
    this.postForm.patchValue({
      postTitle:element.postTitle,
      postDescription:element.postDescription
    })
    if(id == 0){
      debugger
      (element.isBlock)? $('#unblock-modal').modal('show')
      : $('#block-modal').modal('show')
    }

  }
  onUpdate() {
    this.submitted = true;

    // stop here if form is invalid
    if (this.postForm.invalid || !this.postImage) {
        this.postImage = -1
        return;
    }
    let dataToSend = new FormData();
    dataToSend.append('postTitle',this.postForm.value.postTitle)
    dataToSend.append('postDescription',this.postForm.value.postDescription)
    dataToSend.append('postImage',this.postImage?this.postImage:this.postData.postImage)
    debugger
    this.services.updatePost(this.postData._id, dataToSend)
    .subscribe(data=>{
      debugger
      this.getPostList();
      $('#edit').modal('hide')
      this.utils.alert('success',data['message'])
      this.reset()    
    },error=>{
        console.log(error);
        // this.util.alert('error',error.error.message)
      })
  
    } 

    deletePost(){
      debugger
      this.services.deletePost(this.postData._id)
      .subscribe(data=>{
        debugger
        this.getPostList();
        $('#delete-modal').modal('hide')
        this.utils.alert('success',data['message'])
      },error=>{
          console.log(error);
          // this.util.alert('error',error.error.message)
        })
    }
    toggleBolcking(key){
      this.services.tooglePostStatus(this.postData._id,{isBlock:key})
      .subscribe(data=>{
        debugger
        this.getPostList()
        if(key == 1) 
        $('#block-modal').modal('hide');
        else 
        $('#unblock-modal').modal('hide');
        this.utils.alert('success',data['message'])
        
        },error=>{
          console.log(error);
          // this.util.alert('error',error.error.message)
        })
    }        
      reset(){
        this.postForm.reset()
        this.submitted = false;
      }   
      applyFilter(event: Event) {
        const filterValue = (event.target as HTMLInputElement).value;
        this.dataSource.filter = filterValue.trim().toLowerCase();
      }
      open(image): void {
        // open lightbox
         
          const src = (image && image != "N/A") ? image:'assets/img/bc.jpg';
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
}
export interface PeriodicElement {
  id:string;
  title:string;
  description:string;
}

const ELEMENT_DATA: PeriodicElement[] = [
  {id:'#1234', title:'Lorem Ipsum', description:'Lorem Ipsum is simply dummy text of the printing and typesetting industry. '},
  {id:'#1234', title:'Lorem Ipsum', description:'Lorem Ipsum is simply dummy text of the printing and typesetting industry. '},
  {id:'#1234', title:'Lorem Ipsum', description:'Lorem Ipsum is simply dummy text of the printing and typesetting industry. '},
];