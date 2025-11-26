import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ModalNewpostreseauxPage } from './modal-newpostreseaux.page';

const routes: Routes = [
  {
    path: '',
    component: ModalNewpostreseauxPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ModalNewpostreseauxPageRoutingModule {}
