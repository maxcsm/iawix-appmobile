import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { NewProjectFormPageRoutingModule } from './new-project-form-routing.module';

import { NewProjectFormPage } from './new-project-form.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    IonicModule,
    NewProjectFormPageRoutingModule
  ],
  declarations: [NewProjectFormPage]
})
export class NewProjectFormPageModule {}
