import { Component, OnInit, ViewChild } from '@angular/core';
import { NavController, PopoverController, AlertController, MenuController, LoadingController, NavParams, ToastController, InfiniteScrollCustomEvent, IonModal, IonicModule } from '@ionic/angular';
import { RedditService } from 'src/providers/reddit-service';
import { ActivatedRoute, Router } from '@angular/router';
import { OverlayEventDetail } from '@ionic/core/components';
import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { LocalService } from 'src/providers/local.service';
import { CommonModule } from '@angular/common';
import { OpenaiService } from 'src/providers/openai.service';
import { DomSanitizer } from '@angular/platform-browser';


@Component({
  selector: 'app-projet-name',
  templateUrl: './projet-name.page.html',
  styleUrls: ['./projet-name.page.scss'],
  standalone: true,
    imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    ReactiveFormsModule
]
})
export class ProjetNamePage implements OnInit {
  @ViewChild(IonModal)
  modal!: IonModal;




  userInput: string = '';
  table: string="postsReseauxByProjet";
  category:any="";

  id: any;
  pages: any;
  items: any;
  posts: any;
  page:number;
  status:any="";
  filter:string="name";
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
  project: any;
  messages: any=[''];
  names: any;
  loading: boolean=false;

  constructor
  ( public navCtrl: NavController,
    private formBuilder: FormBuilder,
    public popoverCtrl: PopoverController,
    public alertController: AlertController,
    public menu: MenuController,
    public loadingController:LoadingController,
    public redditService:RedditService,
    private route: ActivatedRoute,
    public toastCtrl: ToastController,
    private loadingCtrl: LoadingController,
    private localStore: LocalService,
    private router: Router,
    private openaiService: OpenaiService,
    private sanitizer: DomSanitizer   ) {
    this.page=1;

      this.urlImage=this.redditService.getUrlImage();
  }

  async ngOnInit() {
      this.route.params.subscribe(params => {
       this.id=params['id'];
       this.getProject();
       console.log(this.id);
       this.getData();

      });
    }

  async getProject() {
      this.redditService.postByid("projects",this.id).subscribe(data=>{
        console.log("-----PROJECT------");
          this.project = [data];
        })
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


  async addNewPost(){
  var data = JSON.stringify({
      projet_id : this.id
    });


    console.log(data);
    const loader = await this.loadingController.create({
      message: 'Création de votre nouveau post en cours...',
      });
      loader.present();
  this.redditService.addPost("createSocialPost",data)
  .subscribe(async (response) => {
  setTimeout(() => {

     loader.dismiss();
     this.getData();

     this.createImagePost( response.post_id);
     }, 2000);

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
    loader.present();
     }, 1000);

  this.redditService.addPost("generateImageAndSave",data)
  .subscribe(async (response) => {
     loader.dismiss();
     this.getData();
  })

}






async edit(event: any, item: any) {
this.router.navigateByUrl('/project/' + item.project_id);
}









async selectName(item: any) {


    var data = JSON.stringify({
    });

console.log(data);
  this.iditem=item.id;
  const alert = await this.alertController.create({
    header: 'Sélectionner',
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
      this.redditService.update( "selectName",this.iditem,data)
      .toPromise()
      .then((response) =>
      {

        console.log(response);
      setTimeout(() => {
      this.getData();
   }, 400);
      })}}]
    });
  await alert.present();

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



  async searchIdea(){


       const loader = await this.loadingController.create({
      message: 'Propositions de nom en cours...',
      });
      loader.present();
         this.userInput = `
        Secteur d’activité : ${ this.project[0].domain}
        Produits ou services proposés : ${ this.project[0].content}
        Capitaux propres : ${ this.project[0].budget}
        Objectifs financiers :  5 ans
        Cible (clients visés) :  ${ this.project[0].cible}
        Localisation : ${ this.project[0].location} `;



  this.messages.push({ text: this.userInput, sender: 'user' });
  const prompt = `Génère 4 propositions de noms pour mon entreprise au format JSON strict.
        Chaque proposition doit être un objet avec les clés EXACTES "name" (nom) et "subtitle" (sous-titre).
        Le soustitre doit être cours et accrocheur.
        Uniquement en français
        Renvoie uniquement un tableau JSON, rien d'autre. Exemple attendu :
        [
         {"name":"Exemple Nom1","subtitle":"Sous-titre 1"},
         {"name":"Exemple Nom2","subtitle":"Sous-titre 2"}
        ]
Le nom doit refléter le secteur d’activité, les produits ou services proposés, les capitaux propres, les objectifs financiers, la cible (clients visés) et la localisation.
   Secteur d’activité : ${ this.project[0].domain}
        Produits ou services proposés : ${ this.project[0].content}
        Capitaux propres : ${ this.project[0].budget}
        Objectifs financiers :  5 ans
        Cible (clients visés) :  ${ this.project[0].cible}
        Localisation : ${ this.project[0].location}

  Donne-moi 3 idées de noms sous forme de JSON [{title, subtitle}]`;







  const responseText = await this.openaiService.getChatCompletion(prompt);
  // Extraire le JSON si OpenAI renvoie du texte autour
  this.names = this.extractJSON(responseText);
  console.log('✅ Idées JSON :', this.names);



// ➕ Ajout du foreach
this.names.forEach((item: any, index: number) => {
  console.log(`Item ${index} :`, item);

   this.savePost(loader, item);
});




}


  async savePost(loader:any, item:any){
  var data = JSON.stringify({
      edited_by : this.id,
      category : "name",
      title: item.name,
      subtitle: item.subtitle
    });


    console.log(data);

  this.redditService.addPost("posts",data)
  .subscribe(async (response) => {
  setTimeout(() => {

     loader.dismiss();
     this.getData();


     }, 2000);

  })

}


 extractJSON(text: string): any | null {
  try {
    // Extraire le contenu entre crochets [ ... ]
    const match = text.match(/\[.*\]/s); // /s pour inclure les sauts de ligne
    if (match) {
      return JSON.parse(match[0]); // parse uniquement le tableau JSON
    } else {
      console.warn('Pas de JSON trouvé dans le texte');
      return null;
    }
  } catch (e) {
    console.error('Erreur parsing JSON extrait :', e);
    return null;
  }
}
}
