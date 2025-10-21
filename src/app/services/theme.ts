import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private darkMode = new BehaviorSubject<boolean>(false);
  public darkMode$ = this.darkMode.asObservable();

  constructor() {
    // Vérifier le mode sauvegardé ou les préférences système
    this.initializeTheme();
  }

  private initializeTheme() {
    // Vérifier si un mode est sauvegardé dans localStorage
    const savedTheme = localStorage.getItem('darkMode');
     console.log("Verification theme");
    if (savedTheme !== null) {
      // Utiliser le mode sauvegardé
      this.setDarkMode(JSON.parse(savedTheme));
    } else {
      // Utiliser les préférences système
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      this.setDarkMode(prefersDark);
    }

    // Écouter les changements de préférences système
    window.matchMedia('(prefers-color-scheme: dark)')
      .addEventListener('change', (e) => {
        if (localStorage.getItem('darkMode') === null) {
          this.setDarkMode(e.matches);
        }
      });
  }

  toggleDarkMode() {
    const newMode = !this.darkMode.value;
    this.setDarkMode(newMode);

    // Sauvegarder le choix de l'utilisateur
    localStorage.setItem('darkMode', JSON.stringify(newMode));
  }

  setDarkMode(isDark: boolean) {
    this.darkMode.next(isDark);

    // Appliquer la classe CSS
    document.body.classList.toggle('dark', isDark);

    // Optionnel: mettre à jour la couleur de la status bar
    this.updateStatusBarStyle(isDark);
  }

  private async updateStatusBarStyle(isDark: boolean) {
    try {
      const { StatusBar, Style } = await import('@capacitor/status-bar');

      if (isDark) {
        StatusBar.setStyle({ style: Style.Dark });
        StatusBar.setBackgroundColor({ color: '#1a1a2e' });
      } else {
        StatusBar.setStyle({ style: Style.Light });
        StatusBar.setBackgroundColor({ color: '#ffffff' });
      }
    } catch (error) {
      console.log('StatusBar not available:', error);
    }
  }

  isDarkMode(): boolean {
    return this.darkMode.value;
  }
}
