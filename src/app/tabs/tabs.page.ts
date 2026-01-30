import { Component } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { ChooseNewprojectPage } from '../choose-newproject/choose-newproject.page';

@Component({
  selector: 'app-tabs',
  templateUrl: 'tabs.page.html',
  styleUrls: ['tabs.page.scss'],
  standalone: false,
})
export class TabsPage {

  constructor(private modalCtrl: ModalController) {}

  async openModal() {
    const modal = await this.modalCtrl.create({
      component: ChooseNewprojectPage,
      breakpoints: [0, 0.45, 0.9],
      initialBreakpoint: 0.45,
      backdropDismiss: true,
    });

    await modal.present();

    const { data } = await modal.onDidDismiss();
    if (data?.action === 'choose') {

      console.log('Choisi depuis AppComponent:', data);
      // Traite le choix: navigation, création, appel d'API...
    }
  }
}




