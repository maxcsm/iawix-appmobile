import { CommonModule } from '@angular/common';
import { Component, OnInit, ViewChild } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { IonContent, IonicModule, LoadingController } from '@ionic/angular';
import { LocalService } from 'src/providers/local.service';
import { OpenaiService } from 'src/providers/openai.service';
import { RedditService } from 'src/providers/reddit-service';
import { SpeechRecognition } from '@ionic-native/speech-recognition/ngx';
@Component({
  selector: 'app-project',
  templateUrl: './project.page.html',
  styleUrls: ['./project.page.scss'],
  standalone: true,
     imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    ReactiveFormsModule
]
})
export class ProjectPage implements OnInit {

  @ViewChild('scrollArea', { static: false }) content!: IonContent;


  id: any;
  userInput: string = '';
  response: string = '';
  thread_id: string = '';
  aiResponse = '';
  posts: any;
  messages: any=['Quel est le type d assurance ?'];
  threadId: any;
  assistantId: any;
  vectorID: any;
  vectorStoreId: any;
  assitant_id: any;
  responsedata:any;
  spinner:boolean=false;
  fullText: string="";
  count: any;
  vector_id: any;
  title: any;
  historiques: any;
  sender: any;
  category: any;
  iduser: any;
  corrections: any[] = [];
  text = '';
  isListening = false;
  matches: string[] = [];
  page: number=1;
  total:number=0;
  last_page:number=0;
  per_page:number=20;
  order_id:any="id";
  order_by:any="desc";
  assistants: any;

  constructor(
    public redditService:RedditService,
    public loadingController:LoadingController,
    private openaiService: OpenaiService,
    private localStore: LocalService,
    private route: ActivatedRoute,
    private speechRecognition: SpeechRecognition,
    private router: Router) { }


  async ngOnInit() {


      this.route.params.subscribe(params => {
       this.id=params['id'];
       this.getdata();
       this.getAssistants();
      });
    }

    async getdata() {
      console.log(this.id);
      this.redditService.postByid("projects", this.id).subscribe(data=>{
        console.log(data);
          this.posts = [data];
        /// this.getHistorique(loader);
        })
      }


    async getAssistants(){
    const loading = await this.loadingController.create({
      message: 'Chargement..',
      spinner: 'bubbles',
    });
    await loading.present();
        this.page=1;
        this.redditService.postByid("assistantsByProject",this.id).subscribe(data => {
        loading.dismiss();
        this.assistants = [data][0];
        console.log( this.assistants);
        })
      }


   async edit(item: any) {

    console.log(item.assistant_id);
    this.router.navigateByUrl('/chat/'+this.id+'/'+ item.module_id +'/'+ item.id);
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


