import { Injectable } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import * as moment from 'moment';

@Injectable({
    providedIn: 'root'
})

export class UtilsService {
    private imageChange = new BehaviorSubject('default message');
    profileImgStatus = this.imageChange.asObservable();
    coords:Object;

    constructor(
        private toast: ToastrService,
        private router: Router
    ) { }

    /*storage*/
    set(key, data) {
        window.localStorage.setItem(key, JSON.stringify(data));
    }

    get(key) {
        return JSON.parse(window.localStorage.getItem(key));
    }

    update(key, dataKey, data) {
        let BData = this.get(key);
        this.removeData(key);
        BData[dataKey] = data;
        window.localStorage.setItem(key, JSON.stringify(BData));
    }
    updateProfileImage(status){
        this.imageChange.next(status);
      }
      
    removeData(key) {
        window.localStorage.removeItem(key);
    }

    clear() {
        window.localStorage.clear();
    }

    isDataExist(key) {
        let data = window.localStorage.getItem(key);
        if (data) return true;
        return false;
    }

    dateFormat(date){
        console.log(new Date(moment(date).format('YYYY MM DD')).getTime(),'date',date,moment(date).format('YYYY MM DD'));
        return new Date(moment(date).format('YYYY MM DD')).getTime()
    }
    /*toaster*/
    alert(type, msg) {
        debugger
        switch (type) {
            case "success":
                this.toast.success(msg, 'SUCCESS');
                break;
            case "info":
                this.toast.info(msg, 'INFORMATION');
                break;
            case "error":
                this.toast.error(msg, 'ERROR');
                break;
            case "warn":
                this.toast.warning(msg, 'WARNING');
                break;
            default:
                this.toast.success(msg, 'SUCCESS');
                break;
        }
    }

    // router
    goto(route) {
        this.router.navigate([route]);
    }
    getCurrentLocation(){
        navigator.geolocation.getCurrentPosition(coords=> {
          this.coords = {
            lat: coords.coords.latitude,
            lng: coords.coords.longitude
          };
        window.localStorage.setItem('fudiis_location', JSON.stringify(this.coords));
        window.localStorage.setItem('index', '0')
    
        }, error=> {
          this.coords = {
            lat: 28.6144855,
            lng: 77.3867659
          };
          window.localStorage.setItem('fudiis_location', JSON.stringify(this.coords));
          window.localStorage.setItem('index', '0')
    
        })
      }
}