import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ProjetReseauxPage } from './projet-reseaux.page';

const routes: Routes = [
  {
    path: '',
    component: ProjetReseauxPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ProjetReseauxPageRoutingModule {}
