import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ProjectEditModal } from './project-edit-modal.page';

const routes: Routes = [
  {
    path: '',
    component: ProjectEditModal
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ProjectEditModalPageRoutingModule {}
