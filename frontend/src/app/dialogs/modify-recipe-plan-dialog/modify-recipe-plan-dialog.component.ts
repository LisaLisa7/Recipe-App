import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { PlannedRecipe } from '../../interfaces/plannedRecipe';
import { RecipesService } from '../../services/recipes.service';
import { TriedRecipeDialogComponent } from '../tried-recipe-dialog/tried-recipe-dialog.component';

@Component({
  selector: 'app-modify-recipe-plan-dialog',
  templateUrl: './modify-recipe-plan-dialog.component.html',
  styleUrl: './modify-recipe-plan-dialog.component.scss'
})
export class ModifyRecipePlanDialogComponent {

  r !: PlannedRecipe;

  constructor(public dialogRef:MatDialogRef<ModifyRecipePlanDialogComponent>,
              @Inject(MAT_DIALOG_DATA) public data:PlannedRecipe,
              private recipeService: RecipesService,
              public dialog: MatDialog
            )
  {
      if(data){
        this.r = data;
        //console.log("?????????????")
        //console.log( this.r.title);
      }

  }

  deletePlan(){

    this.recipeService.deletePlannedRecipe(this.r._id).subscribe({
      next: (data) => {

        console.log("deleted planned recipe!")
        this.dialogRef.close("refresh");


      },
      error : (err) =>{
        console.log("error while deleting plan " + err);
      }
    })
  }

  resolvedPlan(){

    this.recipeService.updatePlannedRecipe(this.r._id).subscribe({
      next: (data) =>{
        console.log("Recipe done!");
        this.dialogRef.close("refresh");

        this.openTriedRecipeDialog();
        
        
      },
      error : (err) => {
        console.log("Error while patching plan " + err );
      }
    })
  }

    openTriedRecipeDialog(){
      const dialogRef = this.dialog.open(TriedRecipeDialogComponent,{
        width : '500px',
        data : {"id" : this.r.recipeId,
                "title" : this.r.title
               }
      });
  
      dialogRef.afterClosed().subscribe(result => {
        console.log(result);
      })
    }

}
