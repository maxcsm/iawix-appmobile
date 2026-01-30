import { AuthenticationService } from './../../providers/authentication.service';
import { Component, OnInit } from '@angular/core';
import { IonicModule, LoadingController, ModalController, ToastController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';

import { firstValueFrom } from 'rxjs';
import { LocalService } from 'src/providers/local.service';
import { RedditService } from 'src/providers/reddit-service';
import { HttpErrorResponse } from '@angular/common/http';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterLink]
})
export class LoginPage  implements OnInit{

  onLoginForm =  this.fb.group({
    email: ['', [Validators.required, Validators.pattern('[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,3}$')]],
    password: ['', [Validators.required, Validators.minLength(5)]],
  })

  email: any;
  salutation: any;
  firstname: any;
  lastname: any;
  password: any;
  check1:boolean=false;
  accessToken: any;



  constructor(
    private fb: FormBuilder,
    public redditService:RedditService,
    public loadingController:LoadingController,
    public toastCtrl: ToastController,
    private localStore: LocalService,
    private AuthService:AuthenticationService,
    private modalCtrl: ModalController,
    private router: Router) {}


  ngOnInit() {

  }

  async ionViewWillEnter(){
    this.email = this.localStore.getItem('email');
    if( this.email != null ){
    this.onLoginForm.patchValue({
      email: this.localStore.getItem('email'),
      password: this.localStore.getItem('password')
    });
  }
  }



  async login() {
  const data = {
    email: this.onLoginForm.value.email,
    password: this.onLoginForm.value.password,
  };


  this.email= this.onLoginForm.value.email;
  this.password= this.onLoginForm.value.password;
  try {
  const response = await firstValueFrom(this.redditService.login(data));
      console.log('Connecté avec succès:', response.user);
      this.showToast('Connexion réussie ✅', 'success');
      this.localStore.saveItem('lastname', response.user.lastname);
      this.localStore.saveItem('firstname', response.user.firstname);
      this.localStore.saveItem('token', response.access_token);
      this.localStore.saveItem('email',this.email);
      this.localStore.saveItem('password', this.password);
      this.AuthService.login();

      await this.modalCtrl.dismiss({ authenticated: true });
      // ici tu peux faire une redirection : this.router.navigate(['/home']);
   } catch (error) {
      const err = error as HttpErrorResponse;
      let errorMessage = 'Erreur de connexion';
      if (err.status === 401) {
        errorMessage = 'Email ou mot de passe incorrect';
      } else if (err.status === 0) {
        errorMessage = 'Impossible de contacter le serveur 🌐';
      } else if (err.error?.message) {
        errorMessage = err.error.message;
      }
      this.showToast(errorMessage, 'danger');
    }
  }



async submitForm(){
if (this.onLoginForm.valid) {
      this.login(); }
}


  async showToast(message: string, color: string = 'danger') {
    const toast = await this.toastCtrl.create({
      message,
      duration: 2000,
      position: 'top',
      color, // "success" | "danger" | "warning" etc.
    });
    toast.present();
  }

  async register() {

  await this.modalCtrl.dismiss({ authenticated: false });
  this.router.navigate(['/register']);
  }


}
