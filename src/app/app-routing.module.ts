import { CUSTOM_ELEMENTS_SCHEMA, NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { AuthGuard } from 'src/providers/auth-guard.service';

const routes: Routes = [
  {
  path: '',
   loadChildren: () => import('./tabs/tabs.module').then(m => m.TabsPageModule)
  },
  {
    path: 'login',
    loadChildren: () => import('./login/login.module').then( m => m.LoginPageModule)
  },
  {
    path: 'register',
    loadChildren: () => import('./register/register.module').then( m => m.RegisterPageModule)
  },
  {
    path: 'profil',
    loadChildren: () => import('./profil/profil.module').then( m => m.ProfilPageModule),
    canActivate: [AuthGuard]
  },
  {
    path: 'forgot-password',
    loadChildren: () => import('./forgot-password/forgot-password.module').then( m => m.ForgotPasswordPageModule)
  },
  {
    path: 'projects',
    loadChildren: () => import('./projects/projects.module').then( m => m.ProjectsPageModule),
      canActivate: [AuthGuard]
  },
  {
    path: 'new-project',
    loadChildren: () => import('./new-project/new-project.module').then( m => m.NewProjectPageModule),
      canActivate: [AuthGuard]
  },
  {
    path: 'chat/:projet_id/:assitant_id/:id',
    loadChildren: () => import('./chat/chat.module').then( m => m.ChatPageModule),
    canActivate: [AuthGuard]
  },
  {
    path: 'project/:id',
    loadChildren: () => import('./project/project.module').then( m => m.ProjectPageModule)
  },
  {
    path: 'new-project-form',
    loadChildren: () => import('./new-project-form/new-project-form.module').then( m => m.NewProjectFormPageModule),
    canActivate: [AuthGuard]
  },
  {
    path: 'projet-logo/:id',
    loadChildren: () => import('./projet-logo/projet-logo.module').then( m => m.ProjetLogoPageModule)
  },
  {
    path: 'projet-reseaux/:id',
    loadChildren: () => import('./projet-reseaux/projet-reseaux.module').then( m => m.ProjetReseauxPageModule)
  },
  {
    path: 'projet-name/:id',
    loadChildren: () => import('./projet-name/projet-name.module').then( m => m.ProjetNamePageModule)
  },
  {
    path: 'modal-newpostreseaux',
    loadChildren: () => import('./modal-newpostreseaux/modal-newpostreseaux.module').then( m => m.ModalNewpostreseauxPageModule)
  },
  {
    path: 'choose-newproject',
    loadChildren: () => import('./choose-newproject/choose-newproject.module').then( m => m.ChooseNewprojectPageModule)
  },
  {
    path: 'notifications',
    loadChildren: () => import('./notifications/notifications.module').then( m => m.NotificationsPageModule)
  },
  {
    path: 'notification-detail',
    loadChildren: () => import('./notification-detail/notification-detail.module').then( m => m.NotificationDetailPageModule)
  },
  {
    path: 'modal-page',
    loadChildren: () => import('./modal-page/modal-page.module').then( m => m.ModalPagePageModule)
  },
  {
    path: 'project-edit-modal',
    loadChildren: () => import('./project-edit-modal/project-edit-modal.module').then( m => m.ProjectEditModalPageModule)
  }
];
@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA],
  exports: [RouterModule]
})
export class AppRoutingModule {}
