import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { RedditService } from 'src/providers/reddit-service';
import { NavController, PopoverController, AlertController, MenuController, LoadingController, NavParams, ToastController, InfiniteScrollCustomEvent, IonModal, ModalController, IonContent } from '@ionic/angular';

import { ActivatedRoute, Router } from '@angular/router';
import { OverlayEventDetail } from '@ionic/core/components';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { TranslateConfigService } from 'src/providers/translate-config.service';
import { OpenaiService } from 'src/providers/openai.service';
import { LocalService } from 'src/providers/local.service';
import { firstValueFrom } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';


@Component({
  selector: 'app-new-project',
  templateUrl: './new-project.page.html',
  styleUrls: ['./new-project.page.scss'],
  standalone: false,
})
export class NewProjectPage {

  @ViewChild('scrollArea', { static: false }) content!: IonContent;

  userInput: string = '';
  response: string = '';
  thread_id:any;
  aiResponse = '';
  posts: any;
  messages: any=[''];
  threadId: any;
  assistantId: any;
  vectorID: any;
  vectorStoreId: any;
  assitant_id: any;
  responsedata:any;
  spinner:boolean=false;
  fullText: string="";
  count: any;
  id: any;
  vector_id: any;
  title: any;
  historiques: any;
  sender: any;
  category: any;
  iduser: any;
  assistant_id: any;
  ideas: any;
  selectedIdea: any;

  constructor(
    public redditService:RedditService,
    public loadingController:LoadingController,
    private openaiService: OpenaiService,
    private localStore: LocalService,
    private route: ActivatedRoute,
    private router: Router
  ) {}



  domains = [
  { title: 'E-commerce 🛒💰', subtitle: 'Boutique en ligne, marketplace' },
  { title: 'Services technologiques 💻⚡', subtitle: 'Consulting, coaching, formation' },
  { title: 'Créatif & art 🎨✨', subtitle: 'Design, Art, Contenu' },
  { title: 'Santé & bien-être 🧘‍♂️🌿', subtitle: 'Fitness, nutrition, thérapie' },
  { title: 'Artistes & écrivains 🖌️📖', subtitle: 'Artiste, peintre, romancier, atelier d’écriture' },
  { title: 'Nautisme & maritime ⚓🌊', subtitle: 'Navigation, activités fluviales, tourisme nautique' }
];
  budgets = [10000, 20000, 50000, 100000];

  locations = ["Suisse", "France", "Europe", "Monde entier"];
  cibles = ["Particuliers", "Professionnels", "Etudiants", "Tout le monde "];

  showDomaine = false;
  showBudget = false;
  showLocation = false;
  showCible = false;
  jsonData: any = null;
  aiSuggestions = '';
  loading = false;

  formData: any = {};





  async ionViewWillEnter(){
    this.typeMessage(this.fullMessage, 20); // vitesse = 30ms par lettre
 setTimeout(() => {
   this.loading = true;
   }, 3000);

  setTimeout(() => {
   this.loading = false;
   this.showDomaine = true;
   }, 4000);
  }

fullMessage: string = "Bonjour ! Je suis votre assistant IA spécialisé dans l'accompagnement d'entrepreneurs. Je peux vous aider à développer votre projet.";
displayedMessage: string = "";

async typeMessage(message: string, speed: number = 50) {
  this.displayedMessage = "";
  for (let i = 0; i < message.length; i++) {
    this.displayedMessage += message[i];
    await this.sleep(speed);
  }
}

sleep(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}






  scrollToTop() {
    this.content.scrollToBottom(500); // 500ms for smooth scroll
  }


  async getSpinner() {
    this.spinner=true;

  }

  async stopSpinner() {
    this.spinner=false;

  }







async update(question:any) {
  var data = {
   title:question,
 }
 console.log(data);
 this.redditService.update("assistants", this.id,data)
 .toPromise()
 .then(async (response) =>
 {
  console.log(response);

})}


  // Vérifier si la réponse contient une source
  checkForSource(response: string): boolean {
    const sourcePattern = /†source】./;
    return sourcePattern.test(response);
  }



  searchForAnySource(response: string): boolean {
    const sourcePattern = /\[\d+:\d+†source\]/;
    return sourcePattern.test(response);
  }

scrollToBottom() {
  setTimeout(() => {
    this.content.scrollToBottom(300);
  }, 100);
}




async askAI() {
  console.log("-------- Send message -----------")
  const loader = await this.loadingController.create({});
    loader.present();
  var data = JSON.stringify({
    content:this.userInput,
    thread_id :this.thread_id
    });

  console.log(data);
  this.update(this.userInput);
  this.redditService.addPost("addMessageToThread",data)
  .subscribe(async (response) => {
 console.log("----------------response add---------------");

   console.log(response);
   setTimeout(() => {
   this.runAI();
    this.userInput="";
    loader.dismiss();
   }, 200);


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

async runAI() {
  this.getSpinner();
  this.aiResponse = '';
  this.messages.push({ text: this.userInput, sender: 'user' });

const finalResponse = await this.openaiService.getFinalAIResponse(this.thread_id, this.assistant_id, this.userInput);

const finalJSON = this.extractJSON(finalResponse);
console.log('✅ JSON final :', finalJSON);
this.ideas = finalJSON; // prêt pour *ngFor
console.log('✅ Réponse finale JSON :', this.ideas);


}

async CreateAssistant(){
  var data = JSON.stringify({
      title : "test",
      //userid :this.iduser,
      //category : "chat"
    });
    console.log(data);
    const loader = await this.loadingController.create({
      message: 'Chargement en cours',
      });
      loader.present();
  this.redditService.addPost("assitant_create_withoutfile",data)
  .subscribe(async (response) => {
    setTimeout(() => {
     loader.dismiss();
      this.thread_id=response.thread_id;
      this.assistant_id=response.assitantid;
     }, 1000);
  })
}





  selectDomain(domain: string) {
    this.formData.domain = domain;
    this.showDomaine = false;
    this.loading = true;
 setTimeout(() => {
    this.loading = false;
    this.showBudget = true;
   }, 1000);

  }

  async selectBudget(budget: number) {
    this.formData.budget = budget;
    this.jsonData = this.formData;
    this.showBudget = false;
    this.loading = true;
 setTimeout(() => {
    this.loading = false;
    this.showLocation = true;
   }, 1000);
  }


    selectLocation(location: string) {
    this.formData.location = location;
    this.showLocation = false;
    this.loading = true;
 setTimeout(() => {
    this.loading = false;
    this.showCible = true;
   }, 1000);
  }





    selectCible(cible: string) {
    this.formData.cible = cible;
    this.showCible = false;
    this.loading = true;
 setTimeout(() => {
   this.searchIdea();
   }, 1000);

  }






  async searchIdea(){
  this.userInput=`Je souhaite créer une entreprise dans le domaine ${this.formData.domain}  en ${this.formData.location} avec un budget de ${this.formData.budget} € pour ${this.formData.cible}.
  Donne-moi 3 idées adaptées`;
  this.messages.push({ text: this.userInput, sender: 'user' });
  const prompt = `Je souhaite créer une entreprise dans le domaine ${this.formData.domain} en ${this.formData.location} avec un budget de ${this.formData.budget} € pour ${this.formData.cible}.
  Donne-moi 3 idées originales de business sous forme de JSON [{title, summary}]`;
  const responseText = await this.openaiService.getChatCompletion(prompt);
  // Extraire le JSON si OpenAI renvoie du texte autour
  this.ideas = this.extractJSON(responseText);
  console.log('✅ Idées JSON :', this.ideas);
  this.loading = false;
}

selectIdea(idea: any) {
  console.log('Idée sélectionnée :', idea);
  this.selectedIdea = idea;
  this.formData.title = idea.title;
  this.formData.content = idea.summary;
  // Exemple : afficher un toast ou naviguer vers une autre page
  //
//this.showToast(`Vous avez sélectionné : ${idea.title}`);
this.createProject();
}




async createProject(){

  console.log(this.formData);
  var data = JSON.stringify(  this.formData);
    console.log(data);


    const loader = await this.loadingController.create({
      message: 'Création de votre nouveau projet en cours...',
      });
      loader.present();
  this.redditService.addPost("projects",data)
  .subscribe(async (response) => {
    setTimeout(() => {
      console.log("response");

    this.router.navigate(['/tabs/projects']);

     loader.dismiss();
     }, 3000);
  })
}



}
