import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DomSanitizer } from '@angular/platform-browser';
import { ActivatedRoute, Router } from '@angular/router';
import { AlertController, IonicModule, LoadingController, ModalController, NavController, ToastController } from '@ionic/angular';
import { RedditService } from 'src/providers/reddit-service';

@Component({
  selector: 'app-modal-page',
  templateUrl: './modal-page.page.html',
  styleUrls: ['./modal-page.page.scss'],
  standalone: true,
  imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    ReactiveFormsModule
]
})
export class ModalPagePage implements OnInit {
  content: any;
  title: any;
  constructor(

    public navCtrl: NavController,
    public alertController: AlertController,
    private route: ActivatedRoute,
    public loadingController:LoadingController,
    public redditService:RedditService,
    private router: Router,
    public toastCtrl: ToastController,
    public modalController: ModalController,
    private sanitizer: DomSanitizer) {

   }
  @Input() data: any;



  ngOnInit() {
  console.log("Data reçue :", this.data);
      this.getdata();
   }

   async getdata() {
    this.redditService.getByid("pages", this.data).subscribe(data=>{
    this.title=data.title;
    const html = data.content.replace(/\r\n|\r|\n/g, '<br>');
    this.content =this.sanitizer.bypassSecurityTrustHtml(html);

      })
    }

   dismiss() {
  this.modalController.dismiss(); // sans donnée
   }

}
