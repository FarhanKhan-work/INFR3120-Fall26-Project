import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Navbar } from './components/navbar/navbar';
import { Home } from './components/home/home';
import { GigList } from './components/gig-list/gig-list';
import { GigDetail } from './components/gig-detail/gig-detail';
import { provideHttpClient } from '@angular/common/http';

@NgModule({
  declarations: [
    App,
    Navbar,
    Home,
    GigList,
    GigDetail
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
