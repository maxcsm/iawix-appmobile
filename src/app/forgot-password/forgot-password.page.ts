import { Component, OnInit } from '@angular/core';
import { IonicModule, LoadingController, ToastController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';

import { firstValueFrom } from 'rxjs';
import { LocalService } from 'src/providers/local.service';
import { RedditService } from 'src/providers/reddit-service';
import { Router } from '@angular/router';



@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.page.html',
  styleUrls: ['./forgot-password.page.scss'],
  standalone: true,
   imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    ReactiveFormsModule
  ]
})
export class ForgotPasswordPage {



    onForgotForm =  this.fb.group({
      email: ['', [Validators.required, Validators.pattern('[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,3}$')]],

   })

  email: any;
  constructor(
    private fb: FormBuilder,
    public redditService:RedditService,
    public loadingController:LoadingController,
    public toastCtrl: ToastController,
    private localStore: LocalService,
    private router: Router) {}






async register() {
  const loader = await this.loadingController.create({
    message: 'Enregistrement en cours',
  });
  await loader.present();
await loader.dismiss();


  var data = JSON.stringify({
      email : this.onForgotForm.value.email
    });

  console.log(data);

  try {
    const response = await firstValueFrom(this.redditService.addPost("forgot-password",data));
    console.log(response);

   // this.localStore.saveItem('email', this.email);
   // this.localStore.saveItem('password', this.password);

   // await loader.dismiss();

    setTimeout(async () => {
      this.router.navigateByUrl('/login');


      /*
      const toast = await this.toastCtrl.create({
        cssClass: 'bg-profile',
        message: 'Inscription réussie',
        duration: 3000,
        position: 'bottom',
      });
      await toast.present();
      */
    }, 1000);

  } catch (error) {
    console.error(error);
    await loader.dismiss();
/*
    const toast = await this.toastCtrl.create({
      cssClass: 'bg-profile',
      message: 'Erreur lors de l\'inscription',
      duration: 3000,
      position: 'bottom',
    });
    await toast.present();
    */
  }
}


  submitForm(){
    if (this.onForgotForm.valid) {
      this.register();
   }

  }




}
