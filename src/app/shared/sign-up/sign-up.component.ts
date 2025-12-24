import { Component, OnInit } from '@angular/core';
import { UtilsService } from "../../services/utils.services";
import { ApiService } from "../../services/api.services";
declare var $:any;

@Component({
  selector: 'app-sign-up',
  templateUrl: './sign-up.component.html',
  styleUrls: ['./sign-up.component.css']
})
export class SignUpComponent implements OnInit {

  public profileImgPath;
  profileImgURL: any;
  image = '-1';
  model: any = {};

constructor(private utils:UtilsService,private services:ApiService) { }

  ngOnInit() {
   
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
    this.getLanguages();
    this.getCountries();
  }
  showPass(id){
    if($(id)[0].type == "password") $(id)[0].type = "text";
      else $(id)[0].type = "password";
  }
  
  single = new Array();
  singleFiles(event) {
    this.single = [];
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
  countries;
  getCountries(){
    this.services.getCountries()
    .subscribe(data=>{
      this.countries = data['data'];
      debugger
    },error=>{
        console.log(error);
        // this.util.alert('error',error.error.message)
      })
  
  }
  languages;
  getLanguages(){
    this.services.getLanguages()
    .subscribe(data=>{
      this.languages = data['data'];
      debugger
    },error=>{
        console.log(error);
        // this.util.alert('error',error.error.message)
      })
  
  }
  onSubmit() {
   
  }


}
