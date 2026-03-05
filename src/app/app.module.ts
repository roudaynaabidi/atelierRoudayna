import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AtelierListComponent } from './components/atelier-list/atelier-list.component';
import { AtelierAddComponent } from './components/atelier-add/atelier-add.component';

@NgModule({
  declarations: [
    AppComponent,
    AtelierListComponent,
    AtelierAddComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
