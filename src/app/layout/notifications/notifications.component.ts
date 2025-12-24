import { Component, OnInit } from '@angular/core';
declare var $:any;

@Component({
  selector: 'app-notifications',
  templateUrl: './notifications.component.html',
  styleUrls: ['./notifications.component.css']
})
export class NotificationsComponent implements OnInit {
  chat_card:boolean=false;
  constructor() { }

  ngOnInit() {
  // var allOptions = $("ul").children('li:not(.init)');
  // $("ul").on("click", "li:not(.init)", function() {
  //     allOptions.removeClass('selected');
  //     $(this).addClass('selected');
  //     $("ul").children('.init').html($(this).html());
  //     allOptions.toggle();
  // });

    $(".notification-second").hide();
    $(".add-group").click(function(){
      $(".notification-first").hide();
      $(".notification-second").show();
    });
    $(".notification-third").click(function(){
      $(".notification-first").show();
      $(".notification-second").hide();
    });
  }
 
}
