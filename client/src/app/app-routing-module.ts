import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './components/home/home';
import { GigList } from './components/gig-list/gig-list';
import { GigDetail } from './components/gig-detail/gig-detail';
import { GigNew } from './components/gig-new/gig-new';
import { GigEdit } from './components/gig-edit/gig-edit';
import { Login } from './components/login/login';
import { Register } from './components/register/register';
import { authGuard } from './guards/auth.guard';

const routes: Routes = [
  { path: '', component: Home },
  { path: 'gigs', component: GigList },
  { path: 'gigs/new', component: GigNew, canActivate: [authGuard] },
  { path: 'gigs/:id/edit', component: GigEdit, canActivate: [authGuard] },
  { path: 'gigs/:id', component: GigDetail },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}