import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './components/home/home.component';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import {MatToolbarModule} from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { RecipesComponent } from './components/recipes/recipes.component';
import { FavouritesComponent } from './components/favourites/favourites.component';
import { TrialsComponent } from './components/trials/trials.component';
import { ShoppingListComponent } from './components/shopping-list/shopping-list.component';
import { StorageListComponent } from './components/storage-list/storage-list.component';
import { RecipeCardComponent } from './components/recipe-card/recipe-card.component';
import {MatListModule} from '@angular/material/list';
import { RecipePageComponent } from './components/recipe-page/recipe-page.component';
import { NavigationBarComponent } from './components/navigation-bar/navigation-bar.component';
import { HTTP_INTERCEPTORS, provideHttpClient } from '@angular/common/http';
import { NewRecipeDialogComponent } from './dialogs/new-recipe-dialog/new-recipe-dialog.component';
import {MatDialogModule} from '@angular/material/dialog';
import {MatFormFieldModule} from '@angular/material/form-field';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input'; 
import {MatSelectModule} from '@angular/material/select';
import {MatChipsModule} from '@angular/material/chips';
import {MatIconModule} from '@angular/material/icon';
import {CdkDropList, CdkDrag,} from '@angular/cdk/drag-drop';
import { ReactiveFormsModule } from '@angular/forms';
import {MatDividerModule} from '@angular/material/divider';
import { MatStepperModule } from '@angular/material/stepper';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import {MatPaginatorModule} from '@angular/material/paginator';
import {MatMenuModule} from '@angular/material/menu';
import { ConfirmDialogComponent } from './dialogs/confirm-dialog/confirm-dialog.component';
import { TriedRecipeDialogComponent } from './dialogs/tried-recipe-dialog/tried-recipe-dialog.component';
import {MatRadioModule} from '@angular/material/radio';
import { ModifyRecipePlanDialogComponent } from './dialogs/modify-recipe-plan-dialog/modify-recipe-plan-dialog.component';
import { MeasureConverterComponent } from './components/measure-converter/measure-converter.component';
import { AuthInterceptor } from './auth/auth.interceptor';
import { LoginComponent } from './components/login/login.component';
import { MainLayoutComponent } from './components/main-layout/main-layout.component';
import { NotFoundComponent } from './components/not-found/not-found.component';
import { ProfileComponent } from './components/profile/profile.component';
import { HttpClientModule } from '@angular/common/http';
import { RegisterComponent } from './components/register/register.component';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    NavigationBarComponent,
    RecipesComponent,
    FavouritesComponent,
    TrialsComponent,
    ShoppingListComponent,
    StorageListComponent,
    RecipeCardComponent,
    RecipePageComponent,
    NewRecipeDialogComponent,
    ConfirmDialogComponent,
    TriedRecipeDialogComponent,
    ModifyRecipePlanDialogComponent,
    MeasureConverterComponent,
    LoginComponent,
    MainLayoutComponent,
    NotFoundComponent,
    ProfileComponent,
    RegisterComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    MatToolbarModule,
    MatButtonModule,
    MatListModule,
    MatDialogModule,
    MatFormFieldModule,
    FormsModule,
    MatInputModule,
    MatSelectModule,
    MatChipsModule,
    MatIconModule,
    CdkDropList, CdkDrag,
    ReactiveFormsModule,
    MatDividerModule,
    MatStepperModule,
    MatProgressSpinnerModule,
    MatPaginatorModule,
    MatMenuModule,
    MatRadioModule,
    HttpClientModule
    
  ],
  providers: [
    provideAnimationsAsync(),
    provideHttpClient(),
    {provide: HTTP_INTERCEPTORS,useClass:AuthInterceptor,multi:true}
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
