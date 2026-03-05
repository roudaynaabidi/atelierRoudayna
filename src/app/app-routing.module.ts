import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AtelierListComponent } from './components/atelier-list/atelier-list.component';
import { AtelierAddComponent } from './components/atelier-add/atelier-add.component';

const routes: Routes = [
  { path: '', redirectTo: '/ateliers', pathMatch: 'full' },
  { path: 'ateliers', component: AtelierListComponent },
  { path: 'add', component: AtelierAddComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
