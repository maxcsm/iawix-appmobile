import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ModalNewpostreseauxPageRoutingModule } from './modal-newpostreseaux-routing.module';

import { ModalNewpostreseauxPage } from './modal-newpostreseaux.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ModalNewpostreseauxPageRoutingModule
  ]
})
export class ModalNewpostreseauxPageModule {}
