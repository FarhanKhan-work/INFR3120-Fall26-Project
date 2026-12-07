import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Navbar } from './components/navbar/navbar';
import { Home } from './components/home/home';
import { GigList } from './components/gig-list/gig-list';
import { GigDetail } from './components/gig-detail/gig-detail';
import { provideHttpClient } from '@angular/common/http';
import { Login } from './components/login/login';
import { Register } from './components/register/register';
import { GigNew } from './components/gig-new/gig-new';
import { GigEdit } from './components/gig-edit/gig-edit';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    App,
    Navbar,
    Home,
    GigList,
    GigDetail,
    Login,
    Register,
    GigNew,
    GigEdit
  ],
  imports: [BrowserModule, AppRoutingModule, FormsModule],
  providers: [provideBrowserGlobalErrorListeners(), provideHttpClient()],
  bootstrap: [App]
})
export class AppModule { }
