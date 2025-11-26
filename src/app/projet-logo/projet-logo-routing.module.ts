import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ProjetLogoPage } from './projet-logo.page';

const routes: Routes = [
  {
    path: '',
    component: ProjetLogoPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ProjetLogoPageRoutingModule {}
