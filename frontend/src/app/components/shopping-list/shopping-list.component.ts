import { Component } from '@angular/core';
import { Recipe } from '../../interfaces/recipe';
import { RecipesService } from '../../services/recipes.service';
import { ShoppingItem } from '../../interfaces/shoppingItem';
import { PdfExportService } from '../../services/pdf-export.service';
import { trigger, transition, style, animate} from '@angular/animations'
import { PlannedRecipe } from '../../interfaces/plannedRecipe';
import { MatDialog } from '@angular/material/dialog';
import { ModifyRecipePlanDialogComponent } from '../../dialogs/modify-recipe-plan-dialog/modify-recipe-plan-dialog.component';

@Component({
  selector: 'app-shopping-list',
  templateUrl: './shopping-list.component.html',
  styleUrl: './shopping-list.component.scss',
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
export class ShoppingListComponent {

  recipeList : PlannedRecipe[] = [];
  shoppingList : ShoppingItem[] = [];

  closedIcon = '/assets/closed.svg';
  emptyIcon = '/assets/empty.svg';

  shoppingListMessage = "No planned recipes yet!";


  startIndex = 0;
  visibleNr = 3;

  get visibleRecipes() {
    return this.recipeList.slice(this.startIndex, this.startIndex + this.visibleNr);
  }

  next() {
    if (this.startIndex+ this.visibleNr < this.recipeList.length) {
      this.startIndex++;

    }
  }

  prev() {
    if (this.startIndex > 0) {
      this.startIndex--;

    }
  }

  constructor(private recipeService:RecipesService,
              private exportService:PdfExportService,
              public dialog:MatDialog
  ){

  }
  ngOnInit(){
    this.loadRecipes();
    this.loadShoppingList();
    
    
  }

  loadRecipes(){

    this.recipeService.getAllPlannedRecipes().subscribe({
      next : (data) =>{

        console.log(data);
        this.recipeList = data;
        console.log(this.recipeList);

      },
      error : (err)=>{

        console.log(err);

      }

    })
  }

  loadShoppingList(){
    this.recipeService.getShoppingList().subscribe({
      next: (data) =>{

        this.shoppingList = data;
        console.log(this.shoppingList);

      },
      error : (err) => {
        this.shoppingListMessage = "Service unavailable right now";
        console.log("Error while making shopping list");
      }
    })
  }

  downloadList(){
    this.exportService.exportShoppingList(this.shoppingList);
  }

  openPlannedRecipeDialog(recipe: PlannedRecipe){

    const dialogRef = this.dialog.open(ModifyRecipePlanDialogComponent,{
      width : '300px',
      data: recipe
    });

    dialogRef.afterClosed().subscribe(result =>{

      if(result){

        this.loadRecipes();
        this.loadShoppingList();
      }
      
    })


  }




}
