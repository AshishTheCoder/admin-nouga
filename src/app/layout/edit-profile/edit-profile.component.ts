import { Component, OnInit } from '@angular/core';
import { UtilsService } from "../../services/utils.services";
import { ApiService } from "../../services/api.services";
import {environment} from "../../../environments/environment"

declare var $:any;
declare var iEdit:any;
@Component({
  selector: 'app-edit-profile',
  templateUrl: './edit-profile.component.html',
  styleUrls: ['./edit-profile.component.css']
})
export class EditProfileComponent implements OnInit {
  model:any = {};
  baseUrl = environment.baseUrl
  image;
  constructor(private utils:UtilsService,private services:ApiService) { }

  ngOnInit() {
    this.model = this.utils.get('adminData')
    debugger
    let that =this
    $(document).on("change",".fileInput",function(e2) {
      var img1 = e2.target.files[0];
      that.image = e2.target.files[0]
      if(!iEdit.open(img1, true, function(res1){
        $(e2.target).closest('.profile-img').find(".result").attr("src", res1);  
      })){
        alert("Whoops! That is not an image!");
      }
    });
  }

  updateProfile(){

    let dataToSend = new FormData()
    dataToSend.append('email',this.model.email); 
    dataToSend.append('phone_number',this.model.phone_number); 
    dataToSend.append('location',this.model.location); 
    dataToSend.append('about',this.model.about); 
    dataToSend.append('profileImage',this.image);
    debugger
    this.services.updateProfile(dataToSend)
    .subscribe(data=>{
      delete data['data']['password']
      data['data']['password'] = this.model.password
      this.utils.set('adminData', data['data']);
      this.utils.goto('/profile')
    },error=>{
      console.log(error);
      
    })
  }
}
