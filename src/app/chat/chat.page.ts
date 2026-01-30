import { CommonModule } from '@angular/common';
import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { IonContent, IonicModule, LoadingController, ModalController } from '@ionic/angular';
import { LocalService } from 'src/providers/local.service';
import { OpenaiService } from 'src/providers/openai.service';
import { RedditService } from 'src/providers/reddit-service';
import { SpeechRecognition } from '@ionic-native/speech-recognition/ngx';


@Component({
 selector: 'app-chat',
  templateUrl: './chat.page.html',
  styleUrls: ['./chat.page.scss'],
  standalone: true,
  imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    ReactiveFormsModule]
})

export class ChatPage implements OnInit {
  @ViewChild('scrollArea', { static: false }) content!: IonContent;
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
  id: any;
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

  project: any;
  assistant_id_db: any;





  @Input() projet_id!: string;
  @Input() assistant_id!: string;
  @Input() module_id!: number;
  @Input() step!: number;
  constructor(
    public redditService:RedditService,
    public loadingController:LoadingController,
    private openaiService: OpenaiService,
    private localStore: LocalService,
    private route: ActivatedRoute,
    private router: Router,
    private speechRecognition: SpeechRecognition,
    private modalCtrl: ModalController
  ) {}

  ionViewWillEnter(){
    this.userInput="";
  }

  async checkPermission() {
  const hasPermission = await this.speechRecognition.hasPermission();
  if (!hasPermission) {
    await this.speechRecognition.requestPermission();
  }
}

async ngOnInit() {
    const loader = await this.loadingController.create({
      message: 'Chargement en cours',
      });
      loader.present();


       if (this.projet_id) {
      console.log("Depuis MODAL");
      console.log(this.projet_id);
      console.log(this.assistant_id);
  console.log(this.step);

    this.getProject(this.projet_id);
    this.CreateAssistant(this.projet_id,this.assistant_id,this.module_id, loader);
    }

    // ✅ Cas 2 : ouverture par URL
    else {

      console.log("Depuis URL");
    this.route.params.subscribe(params => {
    let projet_id=params['projet_id'];
    let assistant_id=params['assitant_id'];
    let module_id=params['id'];




    console.log("-----Projet ID----:", projet_id);
    console.log("-----Assistant ID----:", assistant_id);
    console.log("-----Module ID----:", module_id);


    this.getProject(projet_id);
    this.CreateAssistant(projet_id,assistant_id,module_id, loader);
    });
  }

    this.checkPermission();
  }


async CreateAssistant(projet_id:any, assistant_id: string, module_id:number, loader: HTMLIonLoadingElement){
  var data = JSON.stringify({
      assistant_id : assistant_id,
      projet_id: projet_id,
      module_id: module_id
    });
    console.log(data);
  this.redditService.addPost("assitant_create_withoutfile",data)
  .subscribe(async (response) => {
    console.log(response);
    setTimeout(() => {

      this.thread_id=response.thread_id;
      this.assitant_id=response.assitantid;

      this.assistant_id_db=response.assistant_id_db;
      this.getHistorique(loader, module_id);
     }, 50);
  })
}

  async getProject(projet_id:any ) {
      this.redditService.postByid("projects",projet_id).subscribe(data=>{
        console.log("-----PROJECT------");
          this.project = [data];
        })
      }

  async getHistorique(loader: HTMLIonLoadingElement, module_id:number) {

        this.redditService.listMessagesByThread(this.thread_id).subscribe(data => {
        this.historiques=data.messages.data.reverse();
        if(this.historiques.length<1){


          console.log("-----------Num module dans historique-----:", module_id);

       if(module_id==1){

        this.userInput=`Je souhaite des propositions de noms pour mon entreprise.
        Secteur d’activité : ${ this.project[0].domain}
        Produits ou services proposés : ${ this.project[0].content}
        Capitaux propres : ${ this.project[0].budget}
        Objectifs financiers :  5 ans
        Cible (clients visés) :  ${ this.project[0].cible}
        Localisation : ${ this.project[0].location} `;
        this.askAI();
        loader.dismiss();

        }


        if(module_id==2){

        this.userInput=`Je souhaite créer un buiness plan.
        Secteur d’activité : ${ this.project[0].domain}
        Produits ou services proposés : ${ this.project[0].content}
        Capitaux propres : ${ this.project[0].budget}
        Objectifs financiers :  5 ans
        Cible (clients visés) :  ${ this.project[0].cible}
        Localisation : ${ this.project[0].location} `;
        this.askAI();
        loader.dismiss();

        }

        if(module_id==3){

        this.userInput=`Je souhaite avoir des conseils en marketing et en marketing digital pour mon projet.
        Secteur d’activité : ${ this.project[0].domain}
        Produits ou services proposés : ${ this.project[0].content}
        Capitaux propres : ${ this.project[0].budget}
        Objectifs financiers :  5 ans
        Cible (clients visés) :  ${ this.project[0].cible}
        Localisation : ${ this.project[0].location} `;
        this.askAI();
        loader.dismiss();

        }


         if(module_id==7){


          console.log("-----------Module 7 -----:");

        this.userInput=`Je suis à l'etape ${ this.step} du développement de mon projet.
        Secteur d’activité : ${ this.project[0].domain}
        Produits ou services proposés : ${ this.project[0].content}
        Capitaux propres : ${ this.project[0].budget}
        Objectifs financiers :  5 ans
        Cible (clients visés) :  ${ this.project[0].cible}
        Localisation : ${ this.project[0].location} `;


        console.log("-----------User Input -----:", this.userInput);
        this.askAI();
        loader.dismiss();

        }


        } else {

          this.historiques.forEach(async (data: any) => {
            let datatext=data.content[0].text.value;
            this.aiResponse =  datatext.replace(/\*\*/g, '');
            this.messages.push({ text: this.aiResponse  , sender:data.role});
            loader.dismiss();
            this.scrollToBottom();
          });
      }})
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

  async askAI() {
  console.log("-------- Send message -----------")
  const loader = await this.loadingController.create({});
  loader.present();
  var data = JSON.stringify({
  content: this.userInput,
  thread_id :this.thread_id
  });

  this.redditService.addPost("addMessageToThread",data)
  .subscribe(async (response) => {
   console.log(response);
   setTimeout(() => {
   this.runAssitantWithouFile( loader);
    this.userInput="";
    if( this.isListening){
      this.stopListening();
    }

   }, 200);
  })

}


async runAssitantWithouFile(loader: HTMLIonLoadingElement) {
  this.getSpinner();
  this.aiResponse = '';
  this.messages.push({ text: this.userInput, sender: 'user' });
  this.vector_id = "";

  let totalChars = 0; // compteur global
loader.dismiss();
  await this.openaiService.streamThreadSaveQuestionWithoutFile(
    this.thread_id,
    this.assitant_id,
    this.userInput,
    (token, isFinal = false) => {  // <-- si ton service peut envoyer un "isFinal"

      token = token.replace(/\*\*/g, '');

      const lettersOnly = token.replace(/[^a-zA-ZÀ-ÖØ-öø-ÿ]/g, '');
      totalChars += lettersOnly.length;

      console.log("Token reçu :", token);
      console.log("Nombre de lettres dans ce token :", lettersOnly.length);
      console.log("Nombre total de lettres :", totalChars);

      this.aiResponse += token;

      if (this.aiResponse.includes('\n')) {
        this.messages.push({ text: this.aiResponse, sender: 'assistant' });
        this.scrollToBottom();
        this.aiResponse = '';
        this.stopSpinner();
        this.userInput = "";
      }


    }, () => {
    // 🔥 Ce code s'exécute uniquement à la fin du flux
    console.log("Flux  terminé, nombre total de lettres :", totalChars);
    this.saveLetterCount(totalChars);
    this.stopSpinner();
    this.userInput = "";
    this.aiResponse = '';
  }
  );
}


// Exemple de fonction pour stocker le nombre total (BDD, localStorage, etc.)
saveLetterCount(count: number) {
let progress=count/10000;
this.update(progress);
}

async update(progress:any) {
  var data = JSON.stringify( {
   assistant_id_db:this.assistant_id_db,
   progress:progress,
 });
 console.log(data);
 this.redditService.addPost("update_assitant_progress", data)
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









async runAssitant() {
  this.getSpinner();
  this.aiResponse = '';
  this.messages.push({ text: this.userInput, sender: 'user' });
await this.openaiService.streamThreadSaveQuestion( this.thread_id,  this.assitant_id,  this.vector_id, this.userInput,(token) => {
//const regex = /(\d+)\.\s([^\.]+)/g;

token = token.replace(/\*\*/g, '');
console.log(token);
this.aiResponse += token;
console.log(this.aiResponse);
console.log("-----***source******----")

if (this.aiResponse.includes('\n')) {
  this.messages.push({ text: this.aiResponse  , sender: 'assistant' });
  this.scrollToBottom();
  this.aiResponse = '';
  this.stopSpinner();
 // }
  this.userInput="";
}

})
}


correctWord(word: string, index: number) {
  var data = JSON.stringify({
    text : this.userInput,
  });
    this.redditService.addPost("languagetool",data)
    .subscribe(async (response) => {
      console.log(response );
      this.corrections = response.matches.map((m: any) => ({
        word: m.context.text.substr(m.context.offset, m.length),
        offset: m.offset,
        length: m.length,
        suggestions: m.replacements.slice(0, 6).map((r: any) => r.value),
        message: m.message
      }));
});
  }


  onInputChange() {
    if (!this.userInput.endsWith(' ')) return;
    const words = this.userInput.trim().split(/\s+/);
    const lastWord = words[words.length - 1];
    if (lastWord.length < 2) return; // Ignore petits mots (ex: "le", "de", etc.)
    this.correctWord(lastWord, words.length - 1);
  }






applySuggestion(err: any, suggestion: string) {
  const before = this.userInput.slice(0, err.offset);
  const after =this.userInput.slice(err.offset + err.length);
  this.userInput= before + suggestion + after;

  // Supprimer les suggestions appliquées
  this.corrections = this.corrections.filter(c => c.offset !== err.offset);
}



async startListening() {
  if (this.isListening) {
    console.warn('La reconnaissance est déjà en cours');
    return; // ne pas relancer
  }

  try {
    const permission = await this.speechRecognition.requestPermission();

      this.isListening = true;
      this.speechRecognition.startListening({
        language: 'fr-FR',
        showPopup: true,
        showPartial: true,
      }).subscribe(
        (matches: string[]) => {
          this.matches = matches;
          this.isListening = true;
          console.log('Résultat:', matches);
          this.userInput= matches[0];
        },
        (error) => {
          console.error('Erreur reconnaissance vocale :', error);
          this.isListening = false;
        }
      );

  } catch (err) {
    console.warn('Permission refusée', err);
    this.isListening = false;
  }
}


stopListening() {
  this.isListening = false;
  this.speechRecognition.stopListening();

}



  async export() {
  console.log("-------- Send message -----------")
  const loader = await this.loadingController.create({});
  loader.present();
  var data = JSON.stringify({
  assistant_id: this.assistant_id,
  thread_id :this.thread_id
  });

  this.redditService.addPost("runAndDownload",data)
  .subscribe(async (response) => {
   console.log(response);
   setTimeout(() => {
loader.dismiss();

   }, 200);
  })

}

closeChat() {
  this.modalCtrl.dismiss({
    step: this.module_id,
    status: 'completed'
  });
}

}

