import { CUSTOM_ELEMENTS_SCHEMA, NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouteReuseStrategy } from '@angular/router';

import { IonicModule, IonicRouteStrategy } from '@ionic/angular';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { RedditService } from 'src/providers/reddit-service';
import { LocalService } from 'src/providers/local.service';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { AuthenticationService } from 'src/providers/authentication.service';
import { DarkModeToggleComponent } from './dark-mode-toggle/dark-mode-toggle.component';
import { TokenInterceptor } from 'src/providers/auth.token.interceptor';
import { SpeechRecognition } from '@ionic-native/speech-recognition/ngx';



@NgModule({
  declarations: [AppComponent],
  imports: [
    DarkModeToggleComponent,
    BrowserModule,
    IonicModule.forRoot(),
    AppRoutingModule,
    BrowserModule,
    IonicModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,

  ],
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    {
      provide: HTTP_INTERCEPTORS,
      useClass: TokenInterceptor,
      multi: true,
    },
    RedditService,
    LocalService,
    AuthenticationService,
    SpeechRecognition
  ],
  bootstrap: [AppComponent],
   exports: [
    DarkModeToggleComponent
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA],
})
export class AppModule {}
