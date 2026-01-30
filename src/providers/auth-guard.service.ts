import { Injectable } from '@angular/core';
import { CanActivate, CanLoad, Route, UrlSegment, Router } from '@angular/router';
import { AuthenticationService } from './authentication.service';
import { LoginPage } from 'src/app/login/login.page';
import { ModalController } from '@ionic/angular';

@Injectable({
  providedIn: 'root'  // ensures the guard is provided globally
})
export class AuthGuard implements CanActivate, CanLoad {

  constructor(
    private authenticationService: AuthenticationService,
    private router: Router,
    private modalCtrl: ModalController,
  ) {}

  async canActivate(): Promise<boolean> {
    if (!this.authenticationService.isAuthenticated()) {
   //   this.router.navigate(['/login']);
    const modal = await this.modalCtrl.create({
      component: LoginPage,
      breakpoints: [0, 0.45, 0.9],
      initialBreakpoint: 0.45,
      backdropDismiss: true,
    });

    await modal.present();
    // ⬇️ Attendre que l'utilisateur ferme le modal (login réussi)
    const { data } = await modal.onDidDismiss();

    // S'il s'est connecté → autoriser
    if (data?.authenticated === true) {
      return true;
    }

    // Sinon → refuser
    return false;
    }
    return true;
  }


  async canLoad(route: Route, segments: UrlSegment[]): Promise<boolean> {
    if (!this.authenticationService.isAuthenticated()) {
    // this.router.navigate(['/login']);
      return false;
    }
    return true;
  }
}
