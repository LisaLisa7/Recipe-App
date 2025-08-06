import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { FavouritesComponent } from './components/favourites/favourites.component';
import { RecipesComponent } from './components/recipes/recipes.component';
import { TrialsComponent } from './components/trials/trials.component';
import { ShoppingListComponent } from './components/shopping-list/shopping-list.component';
import { RecipePageComponent } from './components/recipe-page/recipe-page.component';
import { LoginComponent } from './components/login/login.component';
import { authGuard } from './auth/auth.guard';
import { MainLayoutComponent } from './components/main-layout/main-layout.component';
import { NotFoundComponent } from './components/not-found/not-found.component';
import { loggedUserGuard } from './auth/logged-user.guard';
import { ProfileComponent } from './components/profile/profile.component';
import { RegisterComponent } from './components/register/register.component';

const routes: Routes = [
  {path:'login',component:LoginComponent,canActivate:[loggedUserGuard]},
  {path:'register',component:RegisterComponent,canActivate:[loggedUserGuard]},

  {
    path: '', component:MainLayoutComponent,canActivate: [authGuard],
    children:[
      {path:'home',component:HomeComponent},
      {path:'recipes',component:RecipesComponent},
      {path:'favorites',component:FavouritesComponent},
      {path:'trials',component:TrialsComponent},
      {path:'shopping-list',component:ShoppingListComponent},
      {path:'profile',component:ProfileComponent},
      {path:'recipes/:id',component:RecipePageComponent},
      {path:'',redirectTo:'home', pathMatch:'full'},
    ]
  },
  {path:'**',component:NotFoundComponent}
  
  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
