import { Component, Input, OnInit } from '@angular/core';
import { ModalController, IonicModule } from '@ionic/angular';
import { IonHeader, IonRadio, IonLabel, IonItem, IonContent, IonToolbar, IonList } from "@ionic/angular/standalone";

@Component({
  selector: 'app-modal-newpostreseaux',
  templateUrl: './modal-newpostreseaux.page.html',
  styleUrls: ['./modal-newpostreseaux.page.scss'],
  imports: [IonicModule],
})
export class ModalNewpostreseauxPage implements OnInit {
  @Input() currentTone: string | null = null;
  selectedTone: any="";
  wordCount: number = 20; // valeur par défaut
  constructor(private modalCtrl: ModalController) {}

  ngOnInit() {
    this.selectedTone = 'professionnel';

  }

  dismiss() {
    this.modalCtrl.dismiss(); // sans donnée
  }

  selectTone(tone: string) {
  this.selectedTone = tone;
}


  setWordCount(n: number) {
    this.wordCount = n;
  }



  confirm() {

    this.modalCtrl.dismiss({
      tone: this.selectedTone,
      wordCount: Number(this.wordCount)
    });
  }
}
