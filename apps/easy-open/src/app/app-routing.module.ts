import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { EnterLinksComponent } from './enter-links/enter-links.component';

const routes: Routes = [
  { path: '', component: EnterLinksComponent }
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, {
      onSameUrlNavigation: 'reload',
      scrollPositionRestoration: 'enabled'
    })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
