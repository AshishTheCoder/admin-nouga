import { Component, OnInit } from '@angular/core';
import { UtilsService } from "../../services/utils.services";
import { ApiService } from "../../services/api.services";
import {environment} from "../../../environments/environment"

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  adminData;
  baseUrl = environment.baseUrl
  constructor(private utils:UtilsService,private services:ApiService) { }

  ngOnInit() {
    this.adminData = this.utils.get('adminData')
    debugger
  }

}
