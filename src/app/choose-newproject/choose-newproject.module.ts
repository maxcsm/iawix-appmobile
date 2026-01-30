import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ChooseNewprojectPageRoutingModule } from './choose-newproject-routing.module';

import { ChooseNewprojectPage } from './choose-newproject.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ChooseNewprojectPageRoutingModule
  ]
})
export class ChooseNewprojectPageModule {}
