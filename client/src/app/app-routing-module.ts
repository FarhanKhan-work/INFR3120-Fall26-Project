import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './components/home/home';
import { GigList } from './components/gig-list/gig-list';
import { GigDetail } from './components/gig-detail/gig-detail';

const routes: Routes = [
  { path: '', component: Home },
  { path: 'gigs', component: GigList },
  { path: 'gigs/:id', component: GigDetail },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}