import { Component, OnInit } from '@angular/core';
import { ChartOptions, ChartType, ChartDataSets, } from 'chart.js';
import { Label, Color } from 'ng2-charts';
import { UtilsService } from "../../services/utils.services";
import { ApiService } from "../../services/api.services";

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  public barChartOptions: ChartOptions = {
    responsive: true,
  };
  public barChartLabels: Label[] = ['Jan', 'Feb', 'March', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  public barChartType: ChartType = 'bar';
  public barChartLegend = false;
  public barChartData: ChartDataSets[] = [
    { data: [65, 59, 80, 81, 56, 55, 40, 54, 85, 96, 75, 68, 38], label: 'Posted List' },
  ];

  public lineChartOptions: ChartOptions = {
    responsive: true,
  };
  public lineChartLabels: Label[] = ['Jan', 'Feb', 'March', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  public lineChartType: ChartType = 'line';
  public lineChartLegend = false;
  public lineChartData: ChartDataSets[] = [
    { data: [65, 59, 80, 81, 56, 55, 40, 54, 85, 96, 75, 68, 38], label: 'Posted List' },
    { data: [45, 57, 75, 65, 48, 98, 91, 85, 80, 76, 65, 58, 88], label: 'Posted List' }
  ];
  
  dashboard
  constructor(private utils:UtilsService,private services:ApiService) { }

  ngOnInit() {
    this.getDashboard()
  }
  
  getDashboard(){
    this.services.getDashboard()
    .subscribe(data=>{
      debugger
      this.dashboard = data['data']
    },error=>{
        console.log(error);
        // this.util.alert('error',error.error.message)
      })
  
  }

}
