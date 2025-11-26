
import { Component, OnInit, ViewChild } from '@angular/core';
import { NavController, PopoverController, AlertController, MenuController, LoadingController, NavParams, ToastController, InfiniteScrollCustomEvent, IonModal, IonicModule, ModalController } from '@ionic/angular';
import { RedditService } from 'src/providers/reddit-service';
import { ActivatedRoute, Router } from '@angular/router';
import { OverlayEventDetail } from '@ionic/core/components';
import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { LocalService } from 'src/providers/local.service';
import { CommonModule } from '@angular/common';
import { ModalNewpostreseauxPage } from '../modal-newpostreseaux/modal-newpostreseaux.page';


@Component({
  selector: 'app-projet-reseaux',
  templateUrl: './projet-reseaux.page.html',
  styleUrls: ['./projet-reseaux.page.scss'],
  standalone: true,
     imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    ReactiveFormsModule
]
})
export class ProjetReseauxPage implements OnInit {
  @ViewChild(IonModal)
  modal!: IonModal;





  table: string="postsReseauxByProjet";
  category:any="";

  id: any;
  pages: any;
  items: any;
  posts: any;
  page:number;
  status:any="";
  filter:string="social";
  wordid: any="";
  total:number=0;
  last_page:number=0;
  per_page:number=10;
  order_id:any="id";
  order_by:any="desc";
  currentpage!: number;

  formgroup!: FormGroup;
  validations_form!: FormGroup;
  title: string="";
  UrlImage: string="";
  iduser: any;
  categories: any;
  urlImage: string;
  iditem: any;

  constructor
  ( public navCtrl: NavController,
    private formBuilder: FormBuilder,
    public popoverCtrl: PopoverController,
    public alertController: AlertController,
    public menu: MenuController,
    public loadingController:LoadingController,
    public redditService:RedditService,
    private route: ActivatedRoute,
    private localStore: LocalService,
    private router: Router,
    private modalCtrl: ModalController,
    private loadingCtrl: LoadingController,
    private toastCtrl: ToastController, ) {
    this.page=1;

      this.urlImage=this.redditService.getUrlImage();
  }

  async ngOnInit() {
      this.route.params.subscribe(params => {
       this.id=params['id'];

       console.log(this.id);
       this.getData();
      });
    }



  async getData(){
    const loading = await this.loadingCtrl.create({
      message: 'Chargement..',
      spinner: 'bubbles',
    });
    await loading.present();
        this.page=1;
        this.redditService.getDataBypageByUser(this.id,this.page,this.table,this.per_page,this.order_id,this.order_by,this.category,this.status,this.filter).subscribe(data => {
        loading.dismiss();
        console.log(data);
          this.posts=data.data;
          this.total=data.total;
          this.per_page=data.per_page;
          this.currentpage=data.current_page;
          this.last_page=data.last_page;
        })
  }

  next(event: any ) {
     if (this.currentpage<this.last_page){
     this.page = this.page +1 ;
      this.redditService.getDataBypageByUser(this.id,this.page,this.table,this.per_page,this.order_id,this.order_by,this.category,this.status,this.filter).subscribe(data => {
        let postspush = data.data;
        for (let post of postspush) {
          this.posts.push(post);
        }
        this.total=data.total;
        this.per_page=data.per_page;
        this.currentpage=data.current_page;
        this.last_page=data.last_page;
      })
      event.target.complete();
    }  else    {
      event.target.complete();
    }
  }

  async  doInfinite(event:any) {
    this.next(event);
  }

  handleChange(event:any) {
   const query = event.target.value.toLowerCase();
   this.filter = query
   this.filter=event.target.value;
   this.page=1;

   setTimeout(() => {
     this.getDataFilter();
    }, 1000);
  }
  async getDataFilter(){
        this.page=1;
        this.redditService.getDataBypageByUser(this.id,this.page,this.table,this.per_page,this.order_id,this.order_by,this.category,this.status,this.filter).subscribe(data => {
          this.posts=data.data;
          this.total=data.total;
          this.per_page=data.per_page;
          this.currentpage=data.current_page;
          this.last_page=data.last_page;
        })
  }

async onChangeWord(event:any){
    this.filter=event.target.value;
    this.page=1;

setTimeout(() => {
  this.getDataFilter();
  }, 1000);
}

onCancelword(selectedValue: any) {
       this.filter=="";
}

reset(){
      this.filter="";
      this.page=1;
      this.per_page=20;
      this.getData();
}

cancel() {
  this.modal.dismiss(null, 'cancel');
}

onWillDismiss(event: Event) {
  const ev = event as CustomEvent<OverlayEventDetail<string>>;
}

async addNewPost() {
  const modal = await this.modalCtrl.create({
    component: ModalNewpostreseauxPage,
    componentProps: { currentTone: 'professionnel' }
  });

  await modal.present();
  const { data } = await modal.onDidDismiss();

  // Si l'utilisateur ferme le modal sans valider → data = null
  if (!data) {
    console.log("Modal fermé sans action, rien à faire.");
    return;
  }

  console.log('Tone chosen:', data.tone);
  console.log('Word count:', data.wordCount);

  // Appel uniquement si les données existent
  this.saveNewPost(data.tone, data.wordCount);
}

  async saveNewPost(tone:any,wordcount:any) {
  var data = JSON.stringify({
      projet_id : this.id,
      tone : tone,
      wordcount:wordcount
    });
    console.log(data);
    const loader = await this.loadingController.create({
    message: 'Création de votre nouveau post en cours...',
    });
      loader.present();
  this.redditService.addPost("createSocialPost",data)
  .subscribe(async (response) => {

     this.createImagePost( response.post_id);


  setTimeout(() => {
     loader.dismiss();

     }, 2000);
  setTimeout(() => {

     this.getData();
     }, 3000);

  })

}




async createImagePost(post_id:any){
  var data = JSON.stringify({
      postid : post_id,
      project_id : this.id
    });
    const loader = await this.loadingController.create({
      message: 'Création de votre image en cours...',
      });

       setTimeout(() => {
   // loader.present();
     }, 4000);

  this.redditService.addPost("generateImageAndSave",data)
  .subscribe(async (response) => {
    // loader.dismiss();

     console.log(response);
     this.getData();
  })

}






async edit(event: any, item: any) {
this.router.navigateByUrl('/project/' + item.project_id);
}














async deletePost(item: any) {

console.log(item);
  this.iditem=item.id;
  const alert = await this.alertController.create({
    header: 'Supprimer',
    message: 'Voulez-vous vraiment ? ',
    buttons: [
      {
        text: 'Annuler',
        role: 'cancel',
        cssClass: 'secondary',
        handler: (blah) => {
        }
      }, {
        text: 'Oui',
        handler: () => {
      this.redditService.delete("posts",this.iditem)
      .toPromise()
      .then((response) =>
      {
      setTimeout(() => {
      this.getData();
   }, 400);
      })}}]
    });
  await alert.present();

 }


 getProjectIcon(domain: string): string {
  switch (domain.toLowerCase()) {
    case 'web':
      return 'globe-outline';
    case 'mobile':
      return 'phone-portrait-outline';
    case 'ia':
      return 'hardware-chip-outline';
    case 'design':
      return 'color-palette-outline';
    case 'finance':
      return 'trending-up-outline';
    default:
      return 'sparkles-outline'; // Icône moderne générique
  }
}

sharePost(post: any) {
  if (navigator.share) {
    navigator.share({
      title: post.title,
      text: post.content,
      url: post.url || window.location.href,
    }).then(() => {
      console.log('Post partagé avec succès');
    }).catch((err) => {
      console.error('Erreur partage:', err);
    });
  } else {
    alert('Partage non supporté sur ce navigateur');
  }
}

}
