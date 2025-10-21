import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthenticationService } from 'src/providers/authentication.service';
import { RedditService } from 'src/providers/reddit-service';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: false,
})
export class Tab1Page {
  posts: any;
  showmyprojets: boolean=false;

  constructor(
    private authService: AuthenticationService,
    public redditService:RedditService,
    private authenticationService: AuthenticationService,
    private router: Router,

  ) {}

  allIdeas: string[] = [
    'Application mobile de gestion du temps ou de productivité.',
    'Plateforme de télétravail pour petites entreprises.',
    'Service de cybersécurité pour PME.',
    'Développement de jeux vidéo indépendants.',
    'Création d’outils SaaS pour automatiser des tâches spécifiques.',
    'Agence de marketing digital spécialisée en réseaux sociaux.',
    'Boutique zéro déchet (produits réutilisables, compostables…).',
    'Service de recyclage et valorisation des déchets électroniques.',
    'Énergie renouvelable pour particuliers (panneaux solaires, kits domestiques).',
    'Ferme urbaine ou production locale d’aliments bio.',
    'Conseil en transition écologique pour entreprises.',
    'Application ou service de suivi santé personnalisé.',
    'Studio de yoga, méditation ou fitness spécialisé.',
    'Coach personnel ou nutritionniste en ligne.',
    'Produits naturels ou bio pour la santé et la beauté.',
    'Services pour le bien-être mental (thérapie, méditation guidée).',
    'Conciergerie ou service d’assistance pour particuliers.',
    'Livraison de repas ou paniers locaux.',
    'Service de nettoyage écologique ou entretien à domicile.',
    'Organisation d’événements ou d’activités pour particuliers et entreprises.',
    'Plateforme de mise en relation de freelances et clients.',
    'Cours en ligne spécialisés (programmation, langues, musique…).',
    'Coaching scolaire ou soutien scolaire personnalisé.',
    'Plateforme pour apprendre des compétences pratiques (cuisine, bricolage…).',
    'Organisation d’ateliers ou bootcamps pour enfants/adultes.',
    'Application pour faciliter l’apprentissage de langues étrangères.',
    'Produits personnalisés à la demande (cadeaux, vêtements, accessoires).',
    'Objets connectés pour la maison ou le bureau.',
    'Impression 3D sur mesure pour particuliers ou entreprises.',
    'Start-up dans la réalité virtuelle ou augmentée.',
    'Création de gadgets innovants pour loisirs ou maison.'
  ];

  currentIdeaIndex = 0;
 ngOnInit() {
    setInterval(() => {
      this.currentIdeaIndex = (this.currentIdeaIndex + 1) % this.allIdeas.length;
    }, 2000); // change d'idée toutes les 2 secondes



  }



   ionViewWillEnter(){
       console.log("-------LOGIN----------------")
    console.log(this.authenticationService.isAuthenticated());
    if(    this.authenticationService.isAuthenticated() ){
     this.getData();
     this.showmyprojets=true;

    }

  }




  newproject() {
    this.router.navigate(['/new-project']);
  }


  newprojectform() {
    this.router.navigate(['/new-project-form']);
  }

  features = [
    {
      title: 'Analyse intelligente',
      text: 'Recevez des suggestions contextuelles et personnalisées pour vos projets.',
      image: 'assets/img/analyse.png'
    },
    {
      title: 'Organisation simplifiée',
      text: 'Regroupez vos idées et documents au même endroit.',
      image: 'assets/img/organisation.png'
    },
    {
      title: 'Collaboration facile',
      text: 'Travaillez en équipe et partagez vos projets en toute simplicité.',
      image: 'assets/img/collaborer.png'
    },
    {
      title: 'Apprentissage continu',
      text: 'L’IA s’adapte et apprend de vos interactions pour mieux vous assister.',
      image: 'assets/img/apprentissage.png'
    }
  ];




  async getData(){
        this.redditService.getDataBypage(1,"projects_byuser",4,"id","desc","","","").subscribe(data => {
          this.posts=data.data;
           console.log(this.posts);
        })
  }

async edit(event: any, feature : any) {
this.router.navigateByUrl('/project/' + feature.project_id);
}

}
