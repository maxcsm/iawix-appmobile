import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TabsPage } from './tabs.page';
import { AuthGuard } from 'src/providers/auth-guard.service';

const routes: Routes = [
  {
    path: 'tabs',
    component: TabsPage,
    children: [
      {
        path: 'tab1',
        loadChildren: () => import('../tab1/tab1.module').then(m => m.Tab1PageModule),
      },
      {
        path: 'projects',
        loadChildren: () => import('../projects/projects.module').then(m => m.ProjectsPageModule),
        canActivate: [AuthGuard]
      },
      {
       path: 'profil',
       loadChildren: () => import('../profil/profil.module').then( m => m.ProfilPageModule),
        canActivate: [AuthGuard]
      },
      {
       path: 'notifications',
       loadChildren: () => import('../notifications/notifications.module').then( m => m.NotificationsPageModule),
        canActivate: [AuthGuard]
      },

      {
       path: 'new',
      loadChildren: () => import('../tab1/tab1.module').then(m => m.Tab1PageModule),
      },
      {
        path: '',
        redirectTo: '/tabs/tab1',
        pathMatch: 'full'
      }
    ]
  },
  {
    path: '',
    redirectTo: '/tabs/tab1',
    pathMatch: 'full'
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
})
export class TabsPageRoutingModule {}
