import { Component } from '@angular/core';
import { RecipesService } from '../../services/recipes.service';
import { Recipe } from '../../interfaces/recipe';
import { trigger, transition, style, animate} from '@angular/animations'

@Component({
  selector: 'app-favourites',
  templateUrl: './favourites.component.html',
  styleUrl: './favourites.component.scss',
  animations: [
      trigger('fadeInOut', [
        transition(':enter', [
          style({ opacity: 0 }),
          animate('300ms ease-in', style({ opacity: 1 })),
        ]),
        transition(':leave', [
          animate('300ms ease-out', style({ opacity: 0 })),
        ]),
      ]),
    ]
})
export class FavouritesComponent {

  recipes !: Recipe[];

  isLoading : boolean = true;
  closedIcon = '/assets/closed.svg';

  

  constructor(private recipeService:RecipesService)
  {

  }


  ngOnInit(){
    this.recipeService.getFavourites().subscribe({
      next:(data) => {
        this.recipes = data;
        console.log(this.recipes);
        this.isLoading = false;

      },
      error : (err) => console.log("Error while loading recipes: ",err)
    });
  }



}
