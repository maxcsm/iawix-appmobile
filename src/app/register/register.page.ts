import { Component } from '@angular/core';
import { IonicModule, LoadingController, ToastController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { LocalService } from 'src/providers/local.service';
import { RedditService } from 'src/providers/reddit-service';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: true,
  imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    ReactiveFormsModule
  ]
})
export class RegisterPage {

    onRegisterForm1 =  this.fb.group({
      firstname: ['', [Validators.required, Validators.minLength(1)]],
      lastname: ['', [Validators.required, Validators.minLength(1)]],
      email: ['', [Validators.required, Validators.pattern('[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,3}$')]],
      password: ['', [Validators.required, Validators.minLength(5)]],
     check1: [true, [Validators.requiredTrue]]
   })

  email: any;
  salutation: any;
  firstname: any;
  lastname: any;
  password: any;
  check1:boolean=false;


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
  const data = {
    email: this.email,
    salutation: this.salutation,
    firstname: this.firstname,
    lastname: this.lastname,
    password: this.password,
    role: 1,
    user_avatar: "data:image/png;base64,..."
  };

  console.log(data);

  try {


    const response = await firstValueFrom(this.redditService.register(data));
    console.log(response);

   this.localStore.saveItem('email', this.email);
   this.localStore.saveItem('password', this.password);

   await loader.dismiss();

    setTimeout(async () => {
      this.router.navigateByUrl('/login');



      const toast = await this.toastCtrl.create({
        cssClass: 'bg-profile',
        message: 'Inscription réussie',
        duration: 3000,
        position: 'bottom',
      });
      await toast.present();

    }, 1000);


      setTimeout(async () => {
      this.router.navigateByUrl('/login');
    }, 2000);



  } catch (error) {
    console.error(error);
    await loader.dismiss();

    const toast = await this.toastCtrl.create({
      cssClass: 'bg-profile',
      message: 'Erreur lors de l\'inscription',
      duration: 3000,
      position: 'bottom',
    });
    await toast.present();

  }
}


  submitForm(){
    if (this.onRegisterForm1.valid) {
      this.register();
   }

  }




}
