import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ProjetNamePageRoutingModule } from './projet-name-routing.module';

import { ProjetNamePage } from './projet-name.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ProjetNamePageRoutingModule
  ]
})
export class ProjetNamePageModule {}
