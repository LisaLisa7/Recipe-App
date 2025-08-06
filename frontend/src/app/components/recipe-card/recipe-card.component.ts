import { Component, EventEmitter, Input, Output} from '@angular/core';
import { Recipe } from '../../interfaces/recipe';
import { RecipesService } from '../../services/recipes.service';
import { NewRecipeDialogComponent } from '../../dialogs/new-recipe-dialog/new-recipe-dialog.component';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialogComponent } from '../../dialogs/confirm-dialog/confirm-dialog.component';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-recipe-card',
  templateUrl: './recipe-card.component.html',
  styleUrl: './recipe-card.component.scss'
})
export class RecipeCardComponent {

  @Input() recipe !: Recipe;
  @Output() refreshParent = new EventEmitter<void>();
  @Output() filterTag = new EventEmitter<string>();



  constructor(private recipeService:RecipesService,
    public dialog:MatDialog,
    private snackbarService :SnackbarService
  ){

  }

  
  // doar in dev btw
  apiUrl = "http://localhost:3000";
  //

  toggleFav(id:string){
    this.recipe.favourite = !this.recipe.favourite;
    console.log(this.recipe.favourite);

    this.recipeService.updateRecipe(id,{"favourite" : this.recipe.favourite}).subscribe({
      next : (data)=>{
        console.log("Recipe updated!\n ",data);

      },
      error : (err) => {

        console.log("Error patching: ", err);

      }
    });

  }

  loadRecipePage(recipe:Recipe){
    console.log(recipe);

  }



  deleteRecipe(id:string){

    this.recipeService.deleteRecipe(id).subscribe({
      next : (data) =>{
        //console.log(data);
        
        this.snackbarService.openSnackBar("Recipe deleted!");
        this.refreshParent.emit();
        //setTimeout(() => {this.refreshParent.emit()},1000);

      },
      error :(err) =>{
        console.log("Error deleting :",err);
      }
    })


  }

  filterByTag(tag:string){
    console.log(tag);
    this.filterTag.emit(tag);


  }

  openModifyDialog(){
    (document.activeElement as HTMLElement)?.blur(); // aveam warning enervant :p

    const dialogRef = this.dialog.open(NewRecipeDialogComponent,{
          width:'500px',
          data:this.recipe
        });
    dialogRef.afterClosed().subscribe(result =>{

      this.refreshParent.emit();
      console.log(result);
    });
  }

  openConfirmDialog(name:string,id:string){
    const dialogRef = this.dialog.open(ConfirmDialogComponent,{
      width:'500px',
      data:name
    });
    dialogRef.afterClosed().subscribe(result =>{
      if(result == 'yes')
      {
        this.deleteRecipe(id);
        //console.log("yes");
        //this.refreshParent.emit();
      }
      /*
      else
        console.log('no');
      */
      

    })
  }
  

}


