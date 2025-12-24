import { Component, OnInit } from '@angular/core';
import { UtilsService } from "../../services/utils.services";
import { ApiService } from "../../services/api.services";
declare var $:any;
@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

constructor(private utils:UtilsService,private services:ApiService) { }
model:any = {}
remember:any = false;
  ngOnInit() {
    // $('#form-login').validate();
    if(this.utils.get('isRemember')){
      this.model = this.utils.get('adminData')
      this.remember = this.utils.get('isRemember')
    }else{
      this.model = {}
    }
  }
  showPass(id){
    if($(id)[0].type == "password") $(id)[0].type = "text";
      else $(id)[0].type = "password";
  }
  onSubmit() {
    debugger

    this.services.login(this.model).subscribe(
      data => {
        debugger
        console.log(data);

        delete data['data']['password']
        data['data']['password'] = this.model.password;
        this.utils.set('nouga_token', data['data']['access_token']);
        this.utils.set('adminData', data['data']);
        this.utils.set('isRemember', this.remember);

        this.utils.alert('success',data['message'])
        setTimeout(() => {
          this.utils.goto('/dashboard');
        }, 1000);
      },
      error => {
        debugger
        console.log(error);
        this.utils.alert('error',error.error.error);
        // this.toastr.error(error.error.message);
      }
    );

  }
  rememberMe(event) {
    debugger
    this.remember = event.target.checked
  }

}
