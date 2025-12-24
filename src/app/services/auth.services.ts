import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
    providedIn: 'root'
})
export class AuthService {

    constructor(private router: Router) { }

    isLoggedIn() {
        let loggedIn = false;
        let userData = localStorage.getItem('fudiis_token');
        if (userData == null) {
            loggedIn = false
        } else {
            loggedIn = true
        }
        return loggedIn;
    }

    logout() {
        debugger;
        localStorage.removeItem('fudiis_token');
        localStorage.removeItem('fudiis_location');
        localStorage.removeItem('adminData');
        this.router.navigate(['/']);
        return true;
    }
}
