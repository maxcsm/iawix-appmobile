import { Component, OnInit, OnDestroy } from '@angular/core';

import { Subscription } from 'rxjs';
import { ThemeService } from '../services/theme';
import { IonItem, IonToggle, IonIcon } from "@ionic/angular/standalone";
import { IonicModule } from "@ionic/angular";

@Component({
  selector: 'app-dark-mode-toggle',
  templateUrl: './dark-mode-toggle.component.html',
  styleUrls: ['./dark-mode-toggle.component.scss'],
  imports: [IonicModule],
    standalone: true
})
export class DarkModeToggleComponent implements OnInit, OnDestroy {
  isDarkMode:boolean = false;
  private subscription!: Subscription;

  constructor(private themeService: ThemeService) {}

  ngOnInit() {
    this.subscription = this.themeService.darkMode$.subscribe(
      (isDark) => {
        this.isDarkMode = isDark;
      }
    );
  }

  ngOnDestroy() {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }

  toggleTheme() {
    this.themeService.toggleDarkMode();
  }
}
