import { Component, OnInit } from '@angular/core';
import { UtilsService } from "../../services/utils.services";
import { ApiService } from "../../services/api.services";
declare var $:any;

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.css']
})
export class ForgotPasswordComponent implements OnInit {

  constructor(private utils:UtilsService,private services:ApiService) { }
model:any = {}
  ngOnInit() {
  }
  onSubmit() {
    debugger

    this.services.forgetPassword(this.model).subscribe(
      data => {
        debugger
        console.log(data);
        this.utils.set('nouga_token', data['data']['access_token']);

        $('#send-link-modal').modal('show')
        // this.utils.alert('success',data['message'])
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
