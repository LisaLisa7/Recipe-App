import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { TriedRecipe } from '../../interfaces/triedRecipe';
import { RecipesService } from '../../services/recipes.service';

@Component({
  selector: 'app-tried-recipe-dialog',
  templateUrl: './tried-recipe-dialog.component.html',
  styleUrl: './tried-recipe-dialog.component.scss'
})
export class TriedRecipeDialogComponent {

  formResult : Partial<TriedRecipe> = {
                                        "feedback" : "",
                                        "success" : false,
                                        "recipeId" : "",
                                        "rating" : 0,
                                      };

  rating = 0;
  hoverRating = 0;
  stars = [1, 2, 3, 4, 5];


  // FOR PATCHING

  patch = false;
  passedEntry : any = {};
  //


  setRating(value: number) {
    this.rating = value;
    this.formResult.rating = this.rating;
  }

  constructor(public dialogRef:MatDialogRef<TriedRecipeDialogComponent>,
              @Inject(MAT_DIALOG_DATA) public data:any,
              private recipeService: RecipesService
  ){


    if(data){
      this.formResult.recipeId = data.id;
      this.formResult.recipeTitle = data.title;

      if(data.rating)
      {
        // ai grija la copiatul obiectelor !!!! 

        this.formResult = {...data};
        this.passedEntry = data;

        this.rating = data.rating;
        this.patch = true;
      }


    }
  }

  deleteEntry(){

    this.recipeService.deleteTriedRecipe(this.passedEntry._id).subscribe({
      next : (data) => {

        console.log("deleted entry");
        this.dialogRef.close('refresh');
      },
      error : (err) => {
        console.log("error while deleting ", err);
      }
    })
  }

  patchSubmit(){

    //console.log("patch");

    const current = this.formResult;

    //console.log(current);

    const patchedForm : any ={};

    for( const key in current){

      // mai safe
      if (!Object.prototype.hasOwnProperty.call(current, key)) continue;

      const originalVal = this.passedEntry[key];
      
      const currentVal = current[key as keyof TriedRecipe];

      const changed = currentVal !== originalVal;

      //console.log(`currentVal ${currentVal} and changed ${originalVal}`);
      //console.log(changed);

      if(changed === true){
        console.log("CHANGE");
        patchedForm[key as keyof TriedRecipe] = currentVal;
      }



    }

    console.log(patchedForm);
    if(JSON.stringify(patchedForm) !== '{}'){
      console.log("dam patch");

      this.recipeService.updateTriedRecipe(this.formResult._id || "",patchedForm).subscribe({
        next : (data) => {
          console.log("patch complete");
          this.dialogRef.close('refresh');
        },
        error : (err) => {
          console.log("error  while patching : ",err);
        }
      });

    }

  }

  postSubmit(){

    if(this.formResult.recipeId )
    {
      this.recipeService.postTriedRecipe(this.formResult).subscribe({
        next: (data) =>{

          console.log("Added cu succes");
          console.log(data);
          this.dialogRef.close();
        },
        error : (err) => {

          console.log("Error: ");
          console.log(err);

        }
      })
    }

  }

  onSubmit(){

    if(this.patch)
      this.patchSubmit();
    else
      this.postSubmit();
  }

}
