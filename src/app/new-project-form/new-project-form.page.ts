import { Component, OnInit } from '@angular/core';
import { IonicModule, LoadingController, ToastController } from '@ionic/angular';
import { CommonModule } from '@angular/common';

import { ActivatedRoute, Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { LocalService } from 'src/providers/local.service';
import { RedditService } from 'src/providers/reddit-service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
@Component({
  selector: 'app-new-project-form',
  templateUrl: './new-project-form.page.html',
  styleUrls: ['./new-project-form.page.scss'],
    standalone: false,
})
export class NewProjectFormPage implements OnInit {

  onProjectForm!: FormGroup;
  email: any;
  salutation: any;
  firstname: any;
  lastname: any;
  password: any;
  check1:boolean=false;


  constructor(
    private formBuilder: FormBuilder,
    public redditService:RedditService,
    public loadingController:LoadingController,
    public toastCtrl: ToastController,
    private localStore: LocalService,
    private router: Router)
    {}



 ngOnInit() {
    this.onProjectForm  = this.formBuilder.group({
      domain: ['', Validators.required],
      title: ['', Validators.required],
      content: ['', Validators.required],
      location: ['', Validators.required],
      budget: ['', [Validators.required, Validators.min(0)]],
      cible: ['', Validators.required],
    });
  }


  submitForm(){
    if (this.onProjectForm.valid) {
     this.createProject();
   }
 }




async createProject() {
  const data = JSON.stringify(this.onProjectForm.value); // ✅ Utiliser .value

  const loader = await this.loadingController.create({
    message: 'Création de votre nouveau projet en cours...',
  });
  await loader.present();

  this.redditService.addPost("projects", data)
    .subscribe(async (response) => {
      console.log("response", response);
      loader.dismiss();
      this.router.navigate(['/tabs/projects']);
    });
}


}
