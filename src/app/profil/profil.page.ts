import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IonicModule, ModalController } from '@ionic/angular';
import { AuthenticationService } from 'src/providers/authentication.service';
import { ThemeService } from '../services/theme';
import { LocalService } from 'src/providers/local.service';
import { ModalPagePage } from '../modal-page/modal-page.page';


@Component({
  selector: 'app-profil',
  templateUrl: './profil.page.html',
  styleUrls: ['./profil.page.scss'],
  standalone: true,
   imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    ReactiveFormsModule
]
})
export class ProfilPage implements OnInit {
  isDarkMode: boolean=false;
  user: any;
  lastname: any;
  firstname: any;
  email:any;
  modelData: any;

  constructor(
    private authService: AuthenticationService,
    private router: Router,
    private themeService: ThemeService,
    private localStore: LocalService,
    public modalController: ModalController
  ) { }


async ionViewWillEnter(){
    this.lastname = this.localStore.getItem('lastname');
    this.firstname = this.localStore.getItem('firstname');
    this.email = this.localStore.getItem('email');
    console.log('Utilisateur chargé:', this.user);
}

logout() {
    this.authService.logout();        // Déconnecte l'utilisateur
  }
 toggleDarkMode() {
    this.themeService.toggleDarkMode();
  }
 ngOnInit() {
    // S'abonner aux changements de thème
    this.themeService.darkMode$.subscribe(
      (isDark) => {
        this.isDarkMode = isDark;
      }
    );
  }


  async openModalPage(id: any) {
    const modal = await this.modalController.create({
      component: ModalPagePage,
      componentProps: {
        data: id   // ➜ Ceci envoie la donnée au modal
      }
    });

    modal.onDidDismiss().then((modalData) => {
      if (modalData?.data) {
        this.modelData = modalData.data;
        console.log('Modal Data : ', modalData.data);
      }
    });

    return modal.present();
  }



}
