import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AlertController, IonicModule, LoadingController, ModalController, NavController, PopoverController, ToastController } from '@ionic/angular';
import { IonHeader, IonContent, IonToolbar, IonButtons, IonTitle } from "@ionic/angular/standalone";
import { RedditService } from 'src/providers/reddit-service';

@Component({
  selector: 'app-notification-detail',
  templateUrl: './notification-detail.page.html',
  styleUrls: ['./notification-detail.page.scss'],
    standalone: true,
     imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    ReactiveFormsModule
]
})
export class NotificationDetailPage implements OnInit {


  onProjectForm!: FormGroup;
  posts: any;
  title: any;
  price: any;
  content: any;
  url: any;
  image: any;
  id: any;
  table: string="notifications";
  file: any;
  gallery: any;
  idgallery: any;

  public editorValue: string = '';


  UrlBase: string="";
  UrlImage: string="";
  subtitle: any;
  view: any;
  email_title: any;
  email_content: any;
  email_actived: any;
  push_title: any;
  push_content: any;
  push_actived: any;
  body: any;



  constructor(
    private formBuilder: FormBuilder,
    public navCtrl: NavController,
    public popoverCtrl: PopoverController,
    public alertController: AlertController,
    private route: ActivatedRoute,
    public loadingController:LoadingController,
    public redditService:RedditService,
    private router: Router,
    public toastCtrl: ToastController,
    public modalController: ModalController) {

   }
  @Input() data: any;

  locations = ["Suisse", "France", "Europe", "Monde entier"];
  cibles = ["Particuliers", "Professionnels", "Etudiants", "Tout le monde"];



  ngOnInit() {
  console.log("Data reçue :", this.data);
      this.getdata();


    this.onProjectForm  = this.formBuilder.group({
      domain: ['', Validators.required],
      title: ['', Validators.required],
      content: ['', Validators.required],
      location: ['', Validators.required],
      budget: [5000, [Validators.required, Validators.min(0)]],
      cible: ['', Validators.required],
    });


   }

   async getdata() {

    console.log(this.id);
    this.redditService.getByid(this.table, this.data).subscribe(data=>{


// Mettre les données dans le formulaire
    this.onProjectForm.patchValue({
      title: data.title,
      content: data.body,
      domain: data.domain || '',
      location: data.location ?? 'France',
      budget: data.budget ?? 5000,
      cible: data.cible || 'Professionnels'
    });

      })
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
      this.dismiss();
    });
}



  dismiss() {
    this.modalController.dismiss(); // sans donnée
  }
}
