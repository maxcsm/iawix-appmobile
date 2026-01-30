import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AlertController, IonicModule, LoadingController, MenuController, ModalController, NavController, PopoverController, ToastController } from '@ionic/angular';
import { LocalService } from 'src/providers/local.service';
import { RedditService } from 'src/providers/reddit-service';
import { NotificationDetailPage } from '../notification-detail/notification-detail.page';

@Component({
  selector: 'app-notifications',
  templateUrl: './notifications.page.html',
  styleUrls: ['./notifications.page.scss'],
     standalone: true,
       imports: [
      IonicModule,
      CommonModule,
      FormsModule,
      ReactiveFormsModule
  ]
})
export class NotificationsPage implements OnInit {


  table: string="notificationsByUser";

  id: any;
  pages: any;
  items: any;
  posts: any;
  page:number;
  title: string="";
  content: string="";
  status:any="";
  category:any="";
  filter:string="";
  wordid: any="";
  total:number=0;
  last_page:number=0;
  per_page:number=20;
  order_id:any="id";
  order_by:any="desc";
  currentpage!: number;

  image: any;
  url: any;
  sessions: any;
  session_id: any;

  start_at: any = new Date().toISOString();
  end_at: any = new Date().toISOString();
  state: any;
  ateliers: any;
  atelier_id: any;
  iduser: any;
  modelData: any;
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
    private localStore: LocalService,
    public modalController: ModalController ) {
    this.page=1;
  }
  ngOnInit() {}

  ionViewWillEnter(){
    this.iduser = this.localStore.getItem('iduser');
    this.getData();
  }


  async getData(){

    console.log(this.iduser);
    //  this.simpleLoader();
    const loading = await this.loadingCtrl.create({
      message: 'Chargement..',
      spinner: 'bubbles',
    });


    await loading.present();
        this.page=1;
        this.redditService.getDataByIdpage(this.iduser,this.page,this.table,this.per_page,this.order_id,this.order_by,this.category,this.status,this.filter).subscribe(data => {
        loading.dismiss();

          this.posts=data.data;
            console.log(this.posts);
          this.total=data.total;
          this.per_page=data.per_page;
          this.currentpage=data.current_page;
          this.last_page=data.last_page;
        })
  }


  next(event: any ) {
     if (this.currentpage<this.last_page){
     this.page = this.page +1 ;
     this.redditService.getDataByIdpage(this.iduser,this.page,this.table,this.per_page,this.order_id,this.order_by,this.category,this.status,this.filter).subscribe(data => {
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
        this.redditService.getDataByIdpage(this.iduser,this.page,this.table,this.per_page,this.order_id,this.order_by,this.category,this.status,this.filter).subscribe(data => {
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



prev() {
    if  (this.page>1){
    this.page = this.page -1;
    this.getData();}}


forward(){
    if  (this.currentpage<this.last_page){
    this.page = this.last_page
    this.redditService.getDataByIdpage(this.iduser,this.page,this.table,this.per_page,this.order_id,this.order_by,this.category,this.status,this.filter).subscribe(data => {
      console.log(data);
      this.posts=data.data;
      this.total=data.total;
      this.per_page=data.per_page;
      this.currentpage=data.current_page;
      this.last_page=data.last_page;
    })
}}

backward() {
  if  (this.currentpage>1){
  this.page=1;
  this.getData();}
}


  async view(event: any, item: any) {



    if(item.seen==0){
      var data = {
         seen:1
       }
       this.redditService.update("notifications",item.id,data)
       .toPromise()
       .then((response) =>{
        setTimeout(() => {
        console.log(item);
       this.openModalInfoDetail(item);
       }, 600);
       })

      } else {
        console.log(item);
          this.openModalInfoDetail(item);

      }
   }


async openModalInfoDetail(item: any) {
  console.log(item.id);

  const modal = await this.modalController.create({
    component: NotificationDetailPage,
 componentProps: {
      data: item.id   // ➜ Ceci envoie la donnée au modal
    }
  });

  modal.onDidDismiss().then((modalData) => {
    if (modalData?.data) {
      this.modelData = modalData.data;
      console.log('Modal Data : ', modalData.data);
      this.getData(); // Rafraîchir les données après fermeture du modal
    }
  });

  return modal.present();
}


   getProjectIcon(id: any): string {
  switch (id) {
    case 3:
      return 'megaphone-outline';
    case 2 :
     return 'document-text-outline';
    case 1:
      return 'color-palette-outline';
    case 'finance':
      return 'trending-up-outline';
    default:
      return 'hardware-chip-outline'; // Icône moderne générique
  }
   }
}

