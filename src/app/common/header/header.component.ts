import { Component, OnInit } from '@angular/core';
import { UtilsService } from "../../services/utils.services";
declare var $: any;

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {

  constructor(private utils:UtilsService) { }
  adminData;

  ngOnInit() {
    setTimeout(function(){ 
        if($('#dashboardPage').length > 0){
          $('#dashboardNav').addClass('show');
          $('#dashboardNav .icon-thumbnail').addClass('bg-success');
          // $('.menu-items li').removeClass('show');
        }
     }, 100);
  
    $('body').addClass('fixed-header dashboard windows desktop');
    $('.page-sidebar').on('mouseover', function(){
      $(this).css('transform', 'translate(210px, 0px)');
      $('body').addClass('sidebar-visible');
    });
    $('.page-sidebar').on('mouseout', function(){
      $(this).css('transform', 'translate3d(0px, 0px, 0px)');
      $('body').removeClass('sidebar-visible');
    });
    $('.sidebar-header-controls .btn-link').on('click', function(){
      // $(this).css('transform', 'translate3d(0px, 0px, 0px)');
      $('body').toggleClass('sidebar-visible menu-pin');
      if($('body').hasClass('menu-pin')){
        $('.page-sidebar').css('transform', 'translate(210px, 0px)');
      }else{
        $('.page-sidebar').css('transform', 'translate3d(0px, 0px, 0px)');
      }
    });
    $('.search-link').on('click', function(){
      $('.overlay[data-pages=search]').removeClass('hide');
    });
    $('.overlay-close').on('click', function(){
      $('.overlay[data-pages=search]').addClass('hide');
    });


    // menu bar
    function close_menu() {
      $('.has-subnav').removeClass('open active');
      $('.has-subnav > .sub-menu').slideUp();
      }
      
      $('.has-subnav > a').click(function(e){
        
        if($(e.target).closest('.has-subnav').is('.open.active')) {
          close_menu();
        }else {
          close_menu();
          $(this).closest('.has-subnav').addClass('open active');
          $(this).next().slideDown();
        }
        e.preventDefault();
      });
      this.adminData = this.utils.get('adminData')
      debugger
  }
  logout(){
    this.utils.removeData('nouga_token');
    this.utils.goto('/login')
  }
}
