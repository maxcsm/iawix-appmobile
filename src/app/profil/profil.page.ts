import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { AuthenticationService } from 'src/providers/authentication.service';
import { ThemeService } from '../services/theme';


@Component({
  selector: 'app-profil',
  templateUrl: './profil.page.html',
  styleUrls: ['./profil.page.scss'],
  standalone: true,
   imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    ReactiveFormsModule
]
})
export class ProfilPage implements OnInit {
  isDarkMode: boolean=false;

  constructor(
    private authService: AuthenticationService,
    private router: Router,
    private themeService: ThemeService
  ) { }


  logout() {
    this.authService.logout();        // Déconnecte l'utilisateur
    this.router.navigate(['/login']); // Redirige vers la page login
  }
 toggleDarkMode() {
    this.themeService.toggleDarkMode();
  }
 ngOnInit() {
    // S'abonner aux changements de thème
    this.themeService.darkMode$.subscribe(
      (isDark) => {
        this.isDarkMode = isDark;
      }
    );
  }

}
