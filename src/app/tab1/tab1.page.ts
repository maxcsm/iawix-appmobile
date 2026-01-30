import { Component, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { IonContent } from '@ionic/angular';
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

this.startIdeaRotation();

  }



   ionViewWillEnter(){
       console.log("-------LOGIN----------------")
    console.log(this.authenticationService.isAuthenticated());
    if(    this.authenticationService.isAuthenticated() ){

     this.showmyprojets=true;

    }

  }
  startIdeaRotation() {
    this.ideaInterval = setInterval(() => {
      this.currentIdeaIndex = (this.currentIdeaIndex + 1) % this.allIdeas.length;
      this.currentIdea = this.allIdeas[this.currentIdeaIndex];
    }, 3500);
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


  @ViewChild(IonContent, { static: false }) content: IonContent | undefined;

  // Animated banner ideas
  ideas = [
    'Transformez vos idées en réalité',
    'Collaborez sans limites',
    'Automatisez l\'impossible',
    'Créez l\'extraordinaire'
  ];

  currentIdea = this.ideas[0];

  // Stats
  stats = [
    { value: 0, target: 50000, label: 'Utilisateurs Actifs' },
    { value: 0, target: 98, label: '% Satisfaction' },
    { value: 0, target: 150, label: 'Pays' },
    { value: 0, target: 24, label: 'Heures Support' }
  ];

 // Features grid
  featuresGrid = [
    {
      icon: 'bulb',
      iconColor: 'orange',
      title: 'Business Plan Professionnel',
      description: 'Créez un business plan détaillé et convaincant. Modèles personnalisables avec projections financières et analyse de marché.',

    },
    {
      icon: 'color-palette',
      iconColor: 'purple',
      title: 'Création de Logo & Identité',
      description: 'Générez votre identité visuelle complète. Logo, charte graphique, et supports de communication professionnels.',

    },
    {
      icon: 'share-social',
      iconColor: 'green',
      title: 'Gestion Réseaux Sociaux',
      description: 'Planifiez et gérez votre présence sur tous les réseaux. Calendrier éditorial et analytics intégrés.',

    }
  ];


  // Horizontal scroll features
  horizontalFeatures = [
    {
      title: 'Génération de Logo IA',
      description: 'Créez un logo unique en quelques minutes grâce à l\'intelligence artificielle',
      image: 'https://images.unsplash.com/photo-1626785774625-ddcddc3445e9?w=400&h=300&fit=crop',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    {
      title: 'Business Model',
      description: 'Structurez votre modèle économique avec notre outil interactif',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=300&fit=crop',
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
    },
    {
      title: 'Charte Graphique',
      description: 'Définissez vos couleurs, typographies et style visuel complet',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop',
      gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
    },
    {
      title: 'Pitch Deck Investisseurs',
      description: 'Créez une présentation convaincante pour séduire vos investisseurs',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop',
      gradient: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)'
    },
    {
      title: 'Nom d\'Entreprise & Slogan',
      description: 'Trouvez le nom parfait et un slogan mémorable pour votre marque',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop',
      gradient: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)'
    }
  ];
  // Process steps
  processSteps = [
    {
      number: '01',
      title: 'Définissez Votre Projet',
      description: 'Répondez à quelques questions sur votre idée d\'entreprise et vos objectifs.'
    },
    {
      number: '02',
      title: 'Générez Vos Contenus',
      description: 'Notre IA crée votre business plan, logo, et stratégie marketing personnalisés.'
    },
    {
      number: '03',
      title: 'Lancez Votre Entreprise',
      description: 'Téléchargez tous vos documents et démarrez votre activité immédiatement.'
    }
  ];


  // Testimonials
  testimonials = [
    {
      text: 'J\'ai créé mon logo et mon business plan en une journée. Incroyable pour lancer mon restaurant !',
      author: 'Marie Dubois',
      role: 'Fondatrice, Le Jardin Gourmand',
      gradient: 'linear-gradient(135deg, #667eea, #764ba2)'
    },
    {
      text: 'La stratégie social media m\'a permis de gagner 5000 followers en 2 mois. Un outil indispensable.',
      author: 'Pierre Martin',
      role: 'CEO, FitLife Coaching',
      gradient: 'linear-gradient(135deg, #f093fb, #f5576c)'
    },
    {
      text: 'Mon pitch deck a séduit les investisseurs. J\'ai levé 200k€ grâce à cette plateforme.',
      author: 'Sophie Laurent',
      role: 'Co-fondatrice, GreenTech Solutions',
      gradient: 'linear-gradient(135deg, #4facfe, #00f2fe)'
    }
  ];

  private ideaInterval: any;
  private statsAnimated = false;






  ionViewWillLeave() {
    // Cleanup
    if (this.ideaInterval) {
      clearInterval(this.ideaInterval);
    }
  }



  animateStats() {
    this.stats.forEach((stat, index) => {
      const duration = 2000;
      const increment = stat.target / (duration / 16);
      let current = 0;

      const animate = () => {
        current += increment;
        if (current < stat.target) {
          stat.value = Math.floor(current);
          requestAnimationFrame(animate);
        } else {
          stat.value = stat.target;
        }
      };

      setTimeout(() => animate(), index * 100);
    });
  }

  getIconColor(color: string): string {
    const colors: { [key: string]: string } = {
      orange: 'linear-gradient(135deg, #f97316, #fb923c)',
      purple: 'linear-gradient(135deg, #8b5cf6, #a78bfa)',
      green: 'linear-gradient(135deg, #10b981, #34d399)'
    };
    return colors[color] ;
  }

  onStartNow() {
    console.log('Start now clicked');
      this.router.navigate(['/new-project']);
  }

  onScheduleDemo() {
    console.log('Schedule demo clicked');
    // Navigate or perform action
  }

  onFreeTrial() {
    console.log('Free trial clicked');
    // Navigate or perform action
  }
}
