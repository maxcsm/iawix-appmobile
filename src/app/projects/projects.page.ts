import { Component, OnInit, ViewChild } from '@angular/core';
import { NavController, PopoverController, AlertController, MenuController, LoadingController, NavParams, ToastController, InfiniteScrollCustomEvent, IonModal, IonicModule } from '@ionic/angular';
import { RedditService } from 'src/providers/reddit-service';
import { Router } from '@angular/router';
import { OverlayEventDetail } from '@ionic/core/components';
import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { LocalService } from 'src/providers/local.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.page.html',
  styleUrls: ['./projects.page.scss'],
  standalone: true,
     imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    ReactiveFormsModule
]
})
export class ProjectsPage implements OnInit {
  @ViewChild(IonModal)
  modal!: IonModal;

  table: string="projects_byuser";
  category:any="";

  id: any;
  pages: any;
  items: any;
  posts: any;
  page:number;
  status:any="1";
  filter:string="";
  wordid: any="";
  total:number=0;
  last_page:number=0;
  per_page:number=20;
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
  viewFilter: string = 'published';


  constructor
  ( public navCtrl: NavController,
    private formBuilder: FormBuilder,
    public popoverCtrl: PopoverController,
    public alertController: AlertController,
    public menu: MenuController,
    public loadingController:LoadingController,
    public redditService:RedditService,
    private router: Router,
    public toastCtrl: ToastController,
    private loadingCtrl: LoadingController,
    private localStore: LocalService ) {
    this.page=1;


      this.urlImage=this.redditService.getUrlImage();
  }

  ngOnInit() {
  //this.getData();
  }


  ionViewWillEnter(){
   this.getData();
  }



  async getData(){
    const loading = await this.loadingCtrl.create({
      message: 'Chargement..',
      spinner: 'bubbles',
    });
    await loading.present();
        this.page=1;
        this.redditService.getDataBypage(this.page,this.table,this.per_page,this.order_id,this.order_by,this.category,this.status,this.filter).subscribe(data => {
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
      this.redditService.getDataBypage(this.page,this.table,this.per_page,this.order_id,this.order_by,this.category,this.status,this.filter).subscribe(data => {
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
        this.redditService.getDataBypage(this.page,this.table,this.per_page,this.order_id,this.order_by,this.category,this.status,this.filter).subscribe(data => {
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


addNewProject(){
  this.router.navigateByUrl('/new-project');

}

async edit(event: any, item: any) {
this.router.navigateByUrl('/project/' + item.project_id);
}



async delete(event: any, item: { project_id: number; }) {
  this.id=item.project_id;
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
      this.redditService.delete("projects",this.id)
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



applyFilters() {
 if (this.viewFilter === 'published') {
      this.status =  1;
       this.getData();
    } else if (this.viewFilter === 'draft') {
      this.status =  0;
       this.getData();
    } else {
      this.status =  "all";
 this.getData();
    }
}




async archiveItem(event: Event, item: any) {
  // Empêcher la propagation du clic pour ne pas déclencher edit()
event.stopPropagation();
// Votre logique d'archivage ici
console.log('Archiver:', item);
    var data = JSON.stringify({

      view : 0

});
console.log(data);


const alert = await this.alertController.create({
    header: 'Sélectionner',
    message: 'Voulez-vous vraiment archiver ? ',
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
      this.redditService.update("projects",item.project_id,data)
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




}
