import { Component } from '@angular/core';
import { RecipesService } from '../../services/recipes.service';
import { TriedRecipe } from '../../interfaces/triedRecipe';
import { trigger, transition, style, animate} from '@angular/animations'
import { MatDialog } from '@angular/material/dialog';
import { TriedRecipeDialogComponent } from '../../dialogs/tried-recipe-dialog/tried-recipe-dialog.component';

@Component({
  selector: 'app-trials',
  templateUrl: './trials.component.html',
  styleUrl: './trials.component.scss',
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
export class TrialsComponent {

  triedRecipes : TriedRecipe[] = [] ;

  constructor(private recipeService:RecipesService,private dialog : MatDialog){
    this.loadData();
  }

  loadData(){

    this.recipeService.getAllTriedRecipes().subscribe({
      next : (data) =>{

        //console.log(data);
        this.triedRecipes = data;

        console.log(this.triedRecipes);

      },
      error : (err) => {

        console.log(err);

      }
    })
  }

  getStarElements(count: number): number[] {
    return Array(count).fill(0);
  }

  openPatchDialog(i : TriedRecipe){

    const dialogRef = this.dialog.open(TriedRecipeDialogComponent,{
      width: '500px',
      data: i
    });

    dialogRef.afterClosed().subscribe(result =>{
      if(result){
        this.loadData();
      }
    })

  }



}
