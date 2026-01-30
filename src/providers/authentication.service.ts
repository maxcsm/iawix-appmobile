import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController, Platform } from '@ionic/angular';
import { BehaviorSubject } from 'rxjs';
import { LocalService } from './local.service';


@Injectable()
export class AuthenticationService {

  authState = new BehaviorSubject(false);
  token: any;
  constructor(
    private router: Router,
    private platform: Platform,
    private localStore: LocalService,
    public toastController: ToastController
  ) {
  //  this.platform.ready().then(() => {
   //   this.ifLoggedIn();
   // });
  }


  isLoggedIn: boolean = false;



ifLoggedIn() {
  this.authState.next(true);
}


async login() {
    this.authState.next(true);
    setTimeout(async () => {
   this.router.navigate(['/tabs']);
    }, 1000);


  }

  logout() {

    this.authState.next(false);
   this.router.navigate(['/tabs']);
  localStorage.removeItem('token'); // ou supprime tout indicateur d'auth
  }

  isAuthenticated() {
    return this.authState.value;
  }


  getToken() {
    this.token = this.localStore.getItem('token');
    return this.token;
  }



}
