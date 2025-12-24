import { Component, OnInit } from '@angular/core';
import { UtilsService } from "../../services/utils.services";
import { ApiService } from "../../services/api.services";
declare var $:any;

@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.css']
})
export class ResetPasswordComponent implements OnInit {

  constructor(private utils:UtilsService,private services:ApiService) { }
  model:any = {}

  ngOnInit() {
  }
  showPass(id){
    if($(id)[0].type == "password") $(id)[0].type = "text";
      else $(id)[0].type = "password";
  }
  onSubmit() {
    // $(".toggle-password").click(function () {
    //   $(this).toggleClass("fa-eye fa-eye-slash");
    //   var input = $($(this).attr("toggle"));
    //   if (input.attr("type") == "password") {
    //     input.attr("type", "text");
    //   } else {
    //     input.attr("type", "password");
    //   }
    // });
    debugger
    if(this.model.password != this.model.cnfmPassword){
      this.utils.alert('warn','Password does not match.')
      return
    }
    this.services.resetPassword(this.model).subscribe(
      data => {
        debugger
        console.log(data);
        $('#send-link-modal').modal('show')

       },
      error => {
        debugger
        console.log(error);
        this.utils.alert('error',error.error.error);
        // this.toastr.error(error.error.message);
      }
    );

  }

}
