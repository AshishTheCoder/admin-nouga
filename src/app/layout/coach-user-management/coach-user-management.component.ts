import { Component, OnInit, ViewChild } from '@angular/core';
import {MatPaginator} from '@angular/material/paginator';
import {MatTableDataSource} from '@angular/material/table';
import { UtilsService } from "../../services/utils.services";
import { ApiService } from "../../services/api.services";
import {environment} from "../../../environments/environment"
import * as moment from 'moment';
import {FormControl, FormGroup} from '@angular/forms';
import { Router } from "@angular/router";
import { IDropdownSettings } from 'ng-multiselect-dropdown';
import { SearchCountryField, CountryISO } from 'ngx-intl-tel-input';
declare var $:any;
@Component({
  selector: 'app-coach-user-management',
  templateUrl: './coach-user-management.component.html',
  styleUrls: ['./coach-user-management.component.css']
})
export class CoachUserManagementComponent implements OnInit {
  dataSource; 
  dataSource1 

  public profileImgPath;
  profileImgURL: any;
  image = '-1';
  model: any = {};
  dropdownList = [];
  dropdownList1 = [];
  selectedItems = [];
  dropdownSettings:IDropdownSettings = {};
  separateDialCode = false;
	SearchCountryField = SearchCountryField;
	CountryISO = CountryISO;
	preferredCountries: CountryISO[] = [CountryISO.UnitedStates, CountryISO.UnitedKingdom];

  @ViewChild(MatPaginator, {static: true}) paginator: MatPaginator;

  displayedColumns: string[] = ['sno', 'jdate',  'name',  'email', 'number','status', 'action'];
  constructor(private utils:UtilsService,private services:ApiService,private router:Router) { }
  userList;
  baseUrl = environment.baseUrl
userData;
key;
coachKey;
reqUser;
length;
expList = [1,2,3,4,5,6,7,8,9,10];

filterForm = new FormGroup({
  fromDate: new FormControl(),
  toDate: new FormControl(),
});

get fromDate() { return this.filterForm.get('fromDate'); }
get toDate() { return this.filterForm.get('toDate'); }
courseArr=[{
  course:'',
  experience:''
}];
addMore(i){
  this.courseArr.push({
    course:'',
    experience:''
  });
  // $(event.target). closest('.mall-addon').find('#dohere').append(' <div class="dohere"> <div class="form-group"> <div class="d-flex align-items-center"> <select class="form-control mr-2"> <option>1</option> </select> <select class="form-control ml-2"> <option>1</option> </select> <button class="btn plus-btn add-more ml-2 mt-2s-plus removeme" type="button"><i class="fa fa-minus"></i></button> </div></div></div>');
  // $('.removeme').click(function (){
  //   // alert("dfsdf");
  //   $(this).closest('.dohere').remove();
  //   });
}
removeOne(i){
  this.courseArr.splice(i,1);
}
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
    // this.dataSource.paginator = this.paginator;

    // $('#tableWithSearch').DataTable({
    //   columnDefs: [
    //     { targets: 'no-sort', orderable: false }
    //   ]
    // });
    // $('#check-all').on('click', function(){
    //   if($(this).is(':checked')){
    //     $('#tableWithSearch tr td:first-child input[type=checkbox]').prop('checked', true);
    //   }else{
    //     $('#tableWithSearch tr td:first-child input[type=checkbox]').prop('checked', false);
    //   }
    // });
    this.dropdownSettings = {
      singleSelection: false,
      idField: 'item_id',
      textField: 'item_text',
      selectAllText: 'Select All',
      unSelectAllText: 'UnSelect All',
      itemsShowLimit: 3,
      allowSearchFilter: true
    };

    this.getUserList(1)
    this.getLanguages();
    this.getCountries();
    this.getCourseList();
    // $("#start_date").datepicker({
    //   opens: 'bottom',
    //   autoclose: true
    // }).on('changeDate', function(selected){
    //   var startDate = new Date(selected.date.valueOf());
    //   $('#end_date').datepicker('setStartDate', startDate);
    // });  
  
    // $("#end_date").datepicker({
    //   opens: 'bottom',
    //   autoclose: true
    // }).on('changeDate', function(selected){
    //     var startDate = new Date(selected.date.valueOf());
    //     $('#start_date').datepicker('setEndDate', startDate);
    // });
    var multiFiles = function(input, placeToInsertImagePreview) {
      if (input.files) {
        console.log(input.files[0])
        // this.imgData = input.files[0]
        var filesAmount = input.files.length;
        var i;
        for (i = 0; i < filesAmount; i++) {
           let reader = new FileReader();
          reader.onload = (e: any)=>{
            var html = $('<li class="marks"><a href="JavaScript:void(0);" data-toggle="modal" data-target="#my-pic"><img src='+ e.target.result +'></a><label class="d-block"><input type="radio" name="select-pic"></label></li>');
            //var html = $('<li><span class="close">&times;</span><video controls=""><source src='+ e.target.result +' type="video/mp4"></video></li>');
            this.docImage.push(input.files[i]);
            $(html).appendTo(placeToInsertImagePreview);
            $('.remove-pic').click(function(){
              $(this).closest('li').remove();
            });
          }
          reader.readAsDataURL(input.files[i]);
        }
      }
    };
    $('#multiImageSelet').on('change', function() {
      multiFiles(this, 'ul.pictures.image');
    });


    // this.selectedItems = [
    //   { item_id: 3, item_text: 'Pune' },
    //   { item_id: 4, item_text: 'Navsari' }
    // ];
  }

  showPass(id){
    if($(id)[0].type == "password") $(id)[0].type = "text";
      else $(id)[0].type = "password";
  }
  courseList
  getCourseList(){
    debugger
    this.services.courseList()
    .subscribe(data=>{
      debugger
        this.courseList = data['data'];
      },error=>{
        console.log(error);
        // this.util.alert('error',error.error.message)
      })
  }
  single = new Array();
  singleFiles(event,key) {
    this.single = [];
    var singleFiles = event.target.files;
    this.image = event.target.files[0];
    (key == -1) ? this.model['profileImage'] = this.image : (key == 1) ? this.model['id_one'] =this.image : (key == 2) ? this.model['id_two'] = this.image: this.model['id_three'] = this.image;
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
  onItemSelect(item: any) {
    console.log(item);
  }
  onSelectAll(items: any) {
    console.log(items);
  }
  countries:any = [];
  getCountries(){
    this.services.getCountries()
    .subscribe(data=>{
      let countryData = data['data'];
      countryData.forEach(element => {
        this.countries.push({
          item_id:element._id,
          item_text:element.name,
        })  
      });
      this.dropdownList = this.countries;
      console.log(this.dropdownList,'this.countries')
      debugger
    },error=>{
        console.log(error);
        // this.util.alert('error',error.error.message)
      })
  
  }
  languages:any = [];
  getLanguages(){
    this.services.getLanguages()
    .subscribe(data=>{
      let languageData = data['data'];
      languageData.forEach(element => {
        this.languages.push({
          item_id:element._id,
          item_text:element.name,
        })  
      });
      this.dropdownList1 = this.languages;
      console.log(this.dropdownList1,'this.languages')
      
      debugger
    },error=>{
        console.log(error);
        // this.util.alert('error',error.error.message)
      })
  
  }

  onSubmit(f) {
    let countryArr = [];
    let langArr = [];
    let dataToSend = new FormData();

    dataToSend.append('name',this.model.name);
    dataToSend.append('email',this.model.email);
    dataToSend.append('currency',this.model.currency);
    dataToSend.append('country_code',this.model['mobileNumber']['dialCode']);
    dataToSend.append('mobile_number',this.model['mobileNumber']['number']);
    dataToSend.append('question_charge',this.model.question_charge);
    dataToSend.append('session_charge',this.model.session_charge);
    for (let index = 0; index < this.model.country_name.length; index++) {
      countryArr.push(this.model.country_name[index]['item_id']);
    }
    dataToSend.append('country_name',JSON.stringify(countryArr));
    for (let index = 0; index < this.model.language.length; index++) {
      langArr.push(this.model.language[index]['item_id']);
    }
    dataToSend.append('language',JSON.stringify(langArr));
    dataToSend.append('password',this.model.password);
    dataToSend.append('course',JSON.stringify(this.courseArr));
    dataToSend.append('profileImage',this.model.profileImage);
    dataToSend.append('id_one',this.model.id_one);
    dataToSend.append('id_two',this.model.id_two);
    dataToSend.append('id_three',this.model.id_three);
    debugger;
    this.services.updateProfileCoach(dataToSend)
    .subscribe(data=>{
      this.getUserList(1);
      f.resetForm();
      $('.imagefile').prop('src','assets/img/2x.jpg');
      $('.imgCoach').val(null);
      $("#coachModal").modal('hide');
    $('.currency').prop('checked',false);
    this.model = {};

      debugger
    },error=>{
        console.log(error);
        // this.util.alert('error',error.error.message)
      })
  }
  resetData(f){
    f.resetForm();
    $('.imagefile').prop('src','assets/img/2x.jpg');
    $('.imgCoach').val(null);
    $("#coachModal").modal('hide');
    $('.currency').prop('checked',false);
    this.model = {};
  }
  approveUser(key){
    
    this.services.toogleUserStatus(this.userData._id,{isApproved:key,reason:$('#comment').val()})
    .subscribe(data=>{
      debugger
     $('#Requestedview').modal('hide');
     this.utils.alert('success',data['message'])
     this.getUserList(0)
      // this.userList = data['data'];
      // setTimeout(() => {
      //   this.dataSource = new MatTableDataSource(data['data'])
      //   this.dataSource.paginator = this.paginator;
      //   // this.dataSource.sort = this.sort;
      //   // this.length = this.userList.length
      // }, 1500);
      },error=>{
        console.log(error);
        // this.util.alert('error',error.error.message)
      })
  }
  getUserList(key){
    debugger
    this.services.userMentorList(key)
    .subscribe(data=>{
      debugger
      this.coachKey = key
      if(key == 1){
        this.userList = data['data'];
      setTimeout(() => {
        this.dataSource = new MatTableDataSource(data['data'])
        this.dataSource.paginator = this.paginator;
        // this.dataSource.sort = this.sort;
        this.length = this.userList.length
      }, 1500);
      }else{
        this.reqUser = data['data'];
        setTimeout(() => {
          this.dataSource = new MatTableDataSource(data['data'])
          this.dataSource.paginator = this.paginator;
          // this.dataSource.sort = this.sort;
          this.length = this.reqUser.length
        }, 1500);
          
      }
      },error=>{
        console.log(error);
        // this.util.alert('error',error.error.message)
      })
  }
  getrequestedUser(key){
    debugger
    this.reqUser =  this.userList.filter(data=>{
      return data.isApproved == key
    })
    setTimeout(() => {
      this.dataSource1 = new MatTableDataSource(this.reqUser)
      this.dataSource1.paginator = this.paginator;
      // this.dataSource.sort = this.sort;
      // this.length = this.userList.length
    }, 1500);
  
  }
  viewUser(user,key){
    this.userData = user
    this.key = key
    if(key == 2){
      this.router.navigate(['/view-coach-user-mgmt'],{queryParams:{id:user._id}})
      // this.utils.set('coachBookings',JSON.stringify(user))
      debugger
    }
  }
  toggleBolcking(){
    this.services.toogleUserStatus(this.userData._id,{is_blocked:this.key})
    .subscribe(data=>{
      debugger
     this.getUserList(1)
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
    debugger
    this.services.deleteUser(this.userData._id)
    .subscribe(data=>{
      debugger
     this.getUserList(1)
     $('#delete-modal').modal('hide');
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
  applyFilter1(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource1.filter = filterValue.trim().toLowerCase();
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
    this.getUserList(1)
    this.getrequestedUser(0)    
  }
  getDateRange1(value) {
    debugger
    const fromDate = value.fromDate
    const toDate = value.toDate
    console.log(fromDate, toDate);
    debugger
    const tempData = this.reqUser;
    let selectedItems = [];
    if(fromDate !== '' && toDate !== '') {
              tempData.forEach((item, index) => {
                if (this.utils.dateFormat(item.createdAt) >= this.utils.dateFormat(fromDate) && this.utils.dateFormat(item.createdAt) <= this.utils.dateFormat(toDate)) {
                  selectedItems.push(item);
            }
        }); 

        this.dataSource1 = new MatTableDataSource(selectedItems);
        this.dataSource1.paginator = this.paginator;
    }
    else{
    this.utils.alert('warn',"Please select from and to date.")
    }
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
export interface RequestedElement {
  sno:string;
  jdate:string;
  name:string;
  email:string;
  number:string;
}

const ELEMENT_DATA1: RequestedElement[] = [
  {sno:'1', jdate:'23rd August 2020', name: 'Charlie',   email: 'xyz@gmail.com', number:'9876879887'},
  {sno:'2', jdate:'23rd August 2020', name: 'Charlie',   email: 'xyz@gmail.com', number:'9876879887'},
  {sno:'3', jdate:'23rd August 2020', name: 'Charlie',   email: 'xyz@gmail.com', number:'9876879887'},
];
