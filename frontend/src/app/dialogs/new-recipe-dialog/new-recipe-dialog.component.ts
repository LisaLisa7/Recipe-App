import { Component,Inject} from '@angular/core';
import { MatChipEditedEvent, MatChipInputEvent } from '@angular/material/chips';
import { CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { COMMA, ENTER, P } from '@angular/cdk/keycodes';
import { RecipesService } from '../../services/recipes.service';
import {tap,switchMap } from 'rxjs';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Recipe } from '../../interfaces/recipe';
import { SnackbarService } from '../../services/snackbar.service';



@Component({
  selector: 'app-new-recipe-dialog',
  templateUrl: './new-recipe-dialog.component.html',
  styleUrl: './new-recipe-dialog.component.scss'
})
export class NewRecipeDialogComponent {

  recipeForm !: FormGroup;

  // FOR PATCHING
  forEditing : boolean = false;
  passedRecipe : any = {};
  //

  photo : File | undefined  = undefined;
  isLoading : boolean = false;

  
  
  readonly separatorKeysCodes = [ENTER, COMMA] as const;

   categoriesList : string[] = [
    'Breakfast',
    'Lunch',
    'Dinner',
    'Drink',
    'Dessert',
    'Appetizer',
    'Snack'
  ];


  constructor(private fb: FormBuilder,
              private recipeService: RecipesService, 
              public dialogRef:MatDialogRef<NewRecipeDialogComponent>,
              @Inject(MAT_DIALOG_DATA) public data:any,
              private snackbarServie:SnackbarService)
  {

    this.recipeForm = this.fb.group({
      title: ['', Validators.required],
      description: [''],
      category: ['', Validators.required],
      ingredients: this.fb.array([]),
      instructions: this.fb.array([]),
      prepTime: [0, [Validators.required, Validators.min(0)]],
      cookingTime: [0, [Validators.required, Validators.min(0)]],
      servingSize: [1, [Validators.required, Validators.min(1)]],
      calories: [0, [Validators.required, Validators.min(0)]],
      difficulty: ['Medium', Validators.required],
      tags: this.fb.array([]),
      imageUrl: [''],
      favourite: [false],
    });

    if(data)
    {
      //console.log(data);
      this.forEditing = true;
      this.passedRecipe = this.data;
      this.recipeForm.patchValue(this.data);

      this.data.ingredients.forEach((i:string) => {
        //console.log(i);
        this.ingredientsArray.push(new FormControl(i));
      });

      this.data.tags.forEach((tag:string)=>{
        this.tagsArray.push(new FormControl(tag));
      })

      this.data.instructions.forEach((i:string)=>{
        this.instructionsArray.push(new FormControl(i));
      })
      

    }
  }

  get ingredientsArray(): FormArray {
    return this.recipeForm.get('ingredients') as FormArray;
  }

  get tagsArray(): FormArray {
    return this.recipeForm.get('tags') as FormArray;
  }

  get instructionsArray(): FormArray<FormControl<string | null>> {
  return this.recipeForm.get('instructions') as FormArray<FormControl<string | null>>;
  }

  addChipToArray(array: FormArray, event: MatChipInputEvent): void {
    const value = (event.value || '').trim();
    if (value) {
      array.push(new FormControl(value));
    }
    //event.input!.value = '';
    event.chipInput!.clear();

  }

  editIngredient(index:number,event:MatChipEditedEvent):void{
    const value = event.value.trim();

    // we remove it if the name becomes empty
    if(!value){
      this.removeChipFromArray(this.ingredientsArray,index);
      return;
    }

    this.ingredientsArray.at(index).setValue(value);

  }


  removeChipFromArray(array: FormArray, index: number): void {
    if (index >= 0) {
      array.removeAt(index);
    }
  }


  addStep(): void {
    this.instructionsArray.push(new FormControl(''));
  }

  removeStep(index: number): void {
    this.instructionsArray.removeAt(index);
  }

  dropStep(event: CdkDragDrop<FormControl[]>): void {
    // just the UI !
    moveItemInArray(
      this.instructionsArray.controls,
      event.previousIndex,
      event.currentIndex
    );

    // the underlying values too
    const updatedValues = this.instructionsArray.controls.map(ctrl => ctrl.value);
    this.instructionsArray.setValue(updatedValues);

  }

  //  < image handling >

  onFileSelected(event: Event) {
    this.photo = (event.target as HTMLInputElement).files?.[0];
    console.log("onFileSelected");
    console.log(this.photo);
  }


  changePhoto(){

    if(this.photo)
      {
        let photoChanged = !this.recipeForm.value['imageUrl'].includes(this.photo.name);

        //console.log(photoChanged);
        let newUrl : string = "";

        if(photoChanged == true)
        {
          
          this.recipeService.uploadImage(this.photo).pipe(
          tap(res => newUrl = res.imageUrl ),
          switchMap(() => this.recipeService.updateRecipe(this.passedRecipe['_id'],{"imageUrl" : newUrl}))).subscribe({
            next: response => {
              console.log("Recipe image updated", response);
              //this.isLoading = false;
              this.snackbarServie.openSnackBar("Image updated!");
              //this.dialogRef.close('refresh');
            },
            error: err => 
              {
                this.snackbarServie.openSnackBar("Image change failed!");
                console.error("Error during submission", err);
                this.isLoading = false;
              }
        });

        }
      }

  }


  //   </image handling>

  // < submiting form > 

  makePatchedObject():Partial<Recipe>{

    const current = this.recipeForm.value;
    //console.log(current);
    const patchedRecipe : Partial<Recipe>={};
    for(const key in current)
    {
      // mai safe
      if (!Object.prototype.hasOwnProperty.call(current, key)) continue;

      const originalVal = this.passedRecipe[key];
      const currentVal = current[key];

      const changed = Array.isArray(currentVal)
        ? JSON.stringify(currentVal) !== JSON.stringify(originalVal)
        : currentVal !== originalVal;

      if (changed) {
        patchedRecipe[key as keyof Recipe] = currentVal;
      }
    }
    //console.log(patchedRecipe);
    return patchedRecipe;

  }

  submitPatch(){
    console.log("submit patch");

    const patchedRecipe = this.makePatchedObject();

    if((JSON.stringify(patchedRecipe) === '{}')){
        console.log("empty patch; not doing request");
        this.dialogRef.close();
        return;
    }

    this.isLoading = true;     
    this.recipeService.updateRecipe(this.data['_id'],patchedRecipe).subscribe({
      next: response => {

        console.log("Recipe patched");
        this.isLoading = false;
        this.dialogRef.close('refresh');
      },
      error: err => {

        console.log("Error during patching : ",err );
        this.isLoading = false;

      }
    });

  }

  submitCreate(){

    console.log("submit create");

    if(this.photo && this.recipeForm.valid){
      this.isLoading = true;

      this.recipeService.uploadImage(this.photo).pipe(
        tap(res => this.recipeForm.patchValue({ imageUrl: res.imageUrl })),
        switchMap(() => this.recipeService.postRecipe(this.recipeForm.value))
      ).subscribe({
        next: response => {
          console.log("Recipe submitted!", response);
          this.isLoading = false;
          this.dialogRef.close('refresh');
        },
        error: err => 
          {
            console.error("Error during submission", err);
            this.isLoading = false;
          }
      });
      }
      

  }

  submit(): void {

    console.log("SUBMIT");

    if(this.forEditing)
      this.submitPatch();
    else
      this.submitCreate();

  }

    // </ submiting form > 


}
