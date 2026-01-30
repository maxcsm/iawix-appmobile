import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ChooseNewprojectPage } from './choose-newproject.page';

const routes: Routes = [
  {
    path: '',
    component: ChooseNewprojectPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ChooseNewprojectPageRoutingModule {}
