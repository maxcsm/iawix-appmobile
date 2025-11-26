import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ProjetReseauxPageRoutingModule } from './projet-reseaux-routing.module';

import { ProjetReseauxPage } from './projet-reseaux.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ProjetReseauxPageRoutingModule
  ],

})
export class ProjetReseauxPageModule {}
