import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MovieDashboardComponent } from './movie-component/movie-dashboard/movie-dashboard.component';
import { MovieCardComponent } from './movie-component/movie-card/movie-card.component';
import { MovieFormComponent } from './movie-component/movie-form/movie-form.component';
import { ProductDashboardComponent } from './product-component/product-dashboard/product-dashboard.component';
import { ProductCardComponent } from './product-component/product-card/product-card.component';
import { ProductFormComponent } from './product-component/product-form/product-form.component';
import { StudentDashboardComponent } from './student-component/student-dashboard/student-dashboard.component';
import { StudentFormComponent } from './student-component/student-form/student-form.component';
import { StudentCardComponent } from './student-component/student-card/student-card.component';
import { TodoDashboardComponent } from './todo-component/todo-dashboard/todo-dashboard.component';
import { TodoFormComponent } from './todo-component/todo-form/todo-form.component';
import { TodoCardComponent } from './todo-component/todo-card/todo-card.component';
import { GetConfirmComponent } from './get-confirm/get-confirm.component';
import { FormsModule } from '@angular/forms';
import { MatDialogModule } from "@angular/material/dialog";
import { MatSnackBarModule } from "@angular/material/snack-bar";
import { MatButtonModule } from "@angular/material/button";
import { MatIconModule } from "@angular/material/icon";

@NgModule({
  declarations: [
    AppComponent,
    MovieDashboardComponent,
    MovieCardComponent,
    MovieFormComponent,
    ProductDashboardComponent,
    ProductCardComponent,
    ProductFormComponent,
    StudentDashboardComponent,
    StudentFormComponent,
    StudentCardComponent,
    TodoDashboardComponent,
    TodoFormComponent,
    TodoCardComponent,
    GetConfirmComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    FormsModule,
    MatDialogModule,
    MatSnackBarModule,
    MatButtonModule,
    MatIconModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
