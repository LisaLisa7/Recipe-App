import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RecipesService } from '../../services/recipes.service';
import { Recipe} from '../../interfaces/recipe';
import { SnackbarService } from '../../services/snackbar.service';
import { MatDialog } from '@angular/material/dialog';
import { TriedRecipeDialogComponent } from '../../dialogs/tried-recipe-dialog/tried-recipe-dialog.component';
import { trigger, transition, style, animate} from '@angular/animations'
import { PdfExportService } from '../../services/pdf-export.service';

@Component({
  selector: 'app-recipe-page',
  templateUrl: './recipe-page.component.html',
  styleUrl: './recipe-page.component.scss',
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
export class RecipePageComponent {


  shopSvg = "/assets/shop.svg";
  feedbackSvg = "/assets/feedback.svg";
  menuSvg = "/assets/menu2.svg";

  recipeId !:string;
  recipe !: Recipe;
  isLoading :boolean = true;

  constructor(private route:ActivatedRoute,
              private recipesService:RecipesService,
              private snackBarService:SnackbarService,
              private exportService:PdfExportService,
              public dialog: MatDialog){

  }

  ngOnInit(){
    this.recipeId = this.route.snapshot.paramMap.get('id')!;
    this.recipesService.getRecipeById(this.recipeId).subscribe({
      next:(data) => { 
        this.recipe = data;
        console.log(this.recipe);
        this.isLoading = false;

       },
      error : (err) => console.log("Error while loading recipe: ",err)

    });
    
  }

  planRecipe(id: string){
    console.log("?");
    this.recipesService.postPlannedRecipe(id).subscribe({
      next:(data) =>{

        console.log("here");
        console.log(data);
        this.snackBarService.openSnackBar("Recipe added to wishlist");
        

      },
      error: (err) => {

        console.log(err);
        this.snackBarService.openSnackBar("Failed to add recipe");

      }

    });
  }

  printRecipe(recipe:Recipe){

    //window.print();
    console.log(recipe);
    this.exportService.exportRecipePage('summaryLayout',recipe);

  }

  openTriedRecipeDialog(){
    const dialogRef = this.dialog.open(TriedRecipeDialogComponent,{
      width : '500px',
      data : {"id" : this.recipe._id,
              "title" : this.recipe.title
             }
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log(result);
    })
  }



}
