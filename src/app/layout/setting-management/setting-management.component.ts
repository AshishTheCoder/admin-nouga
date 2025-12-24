import { Component, OnInit } from '@angular/core';
import { UtilsService } from "../../services/utils.services";
import { ApiService } from "../../services/api.services";
import {NgForm} from '@angular/forms';

declare var CKEDITOR:any;
declare var $:any;

@Component({
  selector: 'app-setting-management',
  templateUrl: './setting-management.component.html',
  styleUrls: ['./setting-management.component.css']
})
export class SettingManagementComponent implements OnInit {

  constructor(private utils:UtilsService,private services:ApiService) { }
  model: any = {};

  ngOnInit() {
    CKEDITOR.replace( 'editor1' );
    this.getTerms()
  
  }
  termsData;
  getTerms(){
    this.services.getTerms()
    .subscribe(data=>{
      debugger
      this.termsData = data['data'][0]
      for(let x in this.termsData){
        let id = 'p#'+x;
        $(id).html(this.termsData[x])
      }
    },error=>{
        console.log(error);
        // this.util.alert('error',error.error.message)
      })
  
  }
  key
  updateTerms(element,key){
    this.model[key] = element
    this.key = key
    CKEDITOR.instances.editor1.setData(element)

  }
  onSubmit() {
    debugger
    var editorText = CKEDITOR.instances.editor1.getData();
    console.log(JSON.stringify(this.model))
    let dataToSend = {};
    dataToSend[this.key] = editorText
       
    this.services.updateTerms(this.termsData._id,dataToSend)
    .subscribe(data=>{
      debugger
      CKEDITOR.instances.editor1.setData('')
      this.getTerms();
      $('#edit').modal('hide')
      this.utils.alert('success',data['message'])
    },error=>{
      console.log(error);
      // this.util.alert('error',error.error.message)
    })
  }
  changePassword(f:NgForm) {
    debugger
    if(this.model.newPassword != this.model.reEnterPassword){
      this.utils.alert('warn','Password does not match.')
      return
    }
    this.services.changePassword(this.model)
    .subscribe(data=>{
      debugger
      if(data['error']){
      this.utils.alert('error',data['error'])
    }else{
      this.utils.alert('success',data['message'])
      f.resetForm();
      }
    },error=>{
      console.log(error);
      // this.util.alert('error',error.error.message)
    })
  }
}
