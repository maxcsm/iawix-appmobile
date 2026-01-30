import { CommonModule } from '@angular/common';
import { Component, OnInit, ViewChild } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { IonContent, IonicModule, LoadingController, ModalController } from '@ionic/angular';
import { LocalService } from 'src/providers/local.service';
import { OpenaiService } from 'src/providers/openai.service';
import { RedditService } from 'src/providers/reddit-service';
import { SpeechRecognition } from '@ionic-native/speech-recognition/ngx';
import { HttpErrorResponse } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { ProjectEditModal } from '../project-edit-modal/project-edit-modal.page';
import { ChatPage } from '../chat/chat.page';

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
  last_logo: any;
  last_logo_count: any;
  last_social: any;
  last_social_count: any;
  urlImage: string;
  last_name: any;
  last_name_count: any;


  chatPromptContent: string = '';
  originalPrompt: string = '';
  isChanged: boolean = false;
  modalInstance: any =null;
  step: any=0;
  constructor(
    public redditService:RedditService,
    public loadingController:LoadingController,
    private openaiService: OpenaiService,
    private localStore: LocalService,
    private route: ActivatedRoute,
    private speechRecognition: SpeechRecognition,
    private router: Router,
    private modalController: ModalController) {
    this.urlImage=this.redditService.getUrlImage();
    }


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

         console.log( this.posts);


         this.chatPromptContent=this.posts[0].content;

         this.originalPrompt = this.chatPromptContent;


        this.step=1;
        /// this.getHistorique(loader);

      setTimeout(async () => {
        this.openAssistantChatBot();
    }, 3000);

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
        this.assistants = [data][0].modules;

        this.last_name = [data][0].last_name;
        this.last_name_count = [data][0].last_name_count;
        this.last_logo = [data][0].last_logo;
        this.last_logo_count = [data][0].last_logo_count;
        this.last_social = [data][0].last_social;
        this.last_social_count = [data][0].last_social_count;

        })
      }


   async edit(item: any) {
    console.log(item.assistant_id);
    if(item.id== 6){
    this.router.navigateByUrl('/projet-reseaux/'+this.id);
    } else if (item.id== 5){
    this.router.navigateByUrl('/projet-logo/'+this.id);
    } else{
    this.router.navigateByUrl('/chat/'+this.id+'/'+ item.module_id +'/'+ item.id);
   }
  }



  async goName() {
    this.router.navigateByUrl('/projet-name/'+this.id);
  }

   async goSocial() {
    this.router.navigateByUrl('/projet-reseaux/'+this.id);
  }


    async goLogo() {
    this.router.navigateByUrl('/projet-logo/'+this.id);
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



  // Vérifie si le texte a changé
  onPromptChange() {
    this.isChanged = this.chatPromptContent !== this.originalPrompt;
  }

  // Enregistrer le texte
  async savePrompt() {
      const loading = await this.loadingController.create({
      message: 'Enregistrement en cours ...',
      spinner: 'bubbles',
    });
    await loading.present();
    console.log('Prompt sauvegardé:', this.chatPromptContent);
    // Ici tu peux appeler ton API Laravel pour sauvegarder
    this.originalPrompt = this.chatPromptContent;
    this.isChanged = false;
     var data = JSON.stringify({
      content : this.chatPromptContent,
    });
    console.log(data);
  this.redditService.update("projects", this.id, data)
  .subscribe(async (response) => {
    console.log(response);
    setTimeout(() => {
    loading.dismiss();
     }, 50);
  })
  }

  async editProject() {
    const modal = await this.modalController.create({
      component: ProjectEditModal,
      componentProps: {
        project: this.posts[0]
      }
    });
    modal.onDidDismiss().then((result) => {
      if (result.role === 'save' && result.data) {
        this.updateProject(result.data);
      }
    });
    return await modal.present();
  }

  async updateProject(updatedProject: any) {
    const loading = await this.loadingController.create({
      message: 'Enregistrement en cours ...',
      spinner: 'bubbles',
    });
    await loading.present();
    console.log('Prompt sauvegardé:',  updatedProject);
    // Ici tu peux appeler ton API Laravel pour sauvegarder

     var data = JSON.stringify({
      cible: updatedProject.cible,
      budget: updatedProject.budget,
      content: updatedProject.content,
      domain: updatedProject.domain,
      location: updatedProject.location,
      name: updatedProject.name,
      subtitle: updatedProject.subtitle,
      title: updatedProject.title,
      image1: updatedProject.image1,

    });

    console.log(data);
  this.redditService.update("projects",updatedProject.id, data)
  .subscribe(async (response) => {
    console.log(response);
    setTimeout(() => {

    this.getdata();
    loading.dismiss();
     }, 50);
  })
  }




async openAssistantChatBot() {

  console.log( "Ouverture ");

  if (this.modalInstance) {
    await this.closeAssistant();
  }


  this.modalInstance = await this.modalController.create({
    component: ChatPage,
    componentProps: {
      projet_id: this.id,
      assistant_id: 'asst_thkGd58h1CPVzUmGd64Mro1o',
      module_id: 7,
      step:this.step

    },
    cssClass: 'ai-assistant-modal',
    breakpoints: [0, 1],
    initialBreakpoint: 1,
    handle: false,
    backdropDismiss: true,
    showBackdrop: true
  });



    // ✅ AJOUT ICI
  this.modalInstance.onDidDismiss().then((data: { data: any; }) => {

    console.log("Chatbot fermé");

    if (data?.data) {
      console.log("Données retournées :", data.data);

      // Exemple :
      // this.lastStepCompleted = data.data.step;
      // this.refreshProject();
    }

    this.modalInstance = null;
  });

  return await this.modalInstance.present();
}





  async closeAssistant() {
    if (this.modalInstance) {
      await this.modalInstance.dismiss();
      this.modalInstance = null;
    }
  }

  isOpen(): boolean {
    return this.modalInstance !== null;
  }

  }



