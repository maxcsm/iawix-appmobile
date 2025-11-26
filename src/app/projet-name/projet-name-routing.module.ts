import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ProjetNamePage } from './projet-name.page';

const routes: Routes = [
  {
    path: '',
    component: ProjetNamePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ProjetNamePageRoutingModule {}
