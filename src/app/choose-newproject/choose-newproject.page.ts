import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IonicModule, ModalController } from '@ionic/angular';
import { IonHeader } from "@ionic/angular/standalone";

@Component({
  selector: 'app-choose-newproject',
  templateUrl: './choose-newproject.page.html',
  styleUrls: ['./choose-newproject.page.scss'],
   standalone: true,
     imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    ReactiveFormsModule
]
})
export class ChooseNewprojectPage implements OnInit {

  constructor(
    private modalCtrl: ModalController,
    private router: Router,
  ) { }

  ngOnInit() {
  }
async cancel() {
await this.modalCtrl.dismiss({ action: 'cancel' });
}




  async newproject() {
    this.router.navigate(['/new-project']);

    await this.modalCtrl.dismiss({ });
  }


  async newprojectform() {
    this.router.navigate(['/new-project-form']);
        await this.modalCtrl.dismiss({ });
  }




}
