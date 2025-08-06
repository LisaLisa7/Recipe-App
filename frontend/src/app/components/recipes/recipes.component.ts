import { Component, ViewChild } from '@angular/core';
import { Recipe } from '../../interfaces/recipe';
import { RecipesService } from '../../services/recipes.service';
import { MatDialog } from '@angular/material/dialog';
import { NewRecipeDialogComponent } from '../../dialogs/new-recipe-dialog/new-recipe-dialog.component';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { trigger, transition, style, animate} from '@angular/animations'
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-recipes',
  templateUrl: './recipes.component.html',
  styleUrl: './recipes.component.scss',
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
export class RecipesComponent {

  @ViewChild(MatPaginator) paginator !: MatPaginator;

  closedIcon = '/assets/closed.svg';

  totalDocs = 0;
  limit=8;
  page=1;

  filterForm : FormGroup;
  typeOptions : string[] = [
    'Breakfast',
    'Lunch',
    'Dinner',
    'Drink',
    'Dessert',
    'Appetizer',
    'Snack'
  ];

  difficulties = ['Easy', 'Medium', 'Hard'];
 
  constructor(private recipesService:RecipesService,public dialog:MatDialog, private fb: FormBuilder)
  {
    this.filterForm = this.fb.group({
      categories: [[]],
      difficulties: [[]],
    });
  }

  recipesList : Recipe[] = [];
  searchQuerry : string = '';
  selectedTag :string = '';


  ngOnInit(){
    this.loadData(this.page, this.limit);
  }

  onPageChange(event:PageEvent){
    this.page = event.pageIndex +1 ;
    this.limit = event.pageSize;
    this.loadData(this.page,this.limit);
  }

  loadData(page:number, limit:number){
    console.log("Loaded data")!;

    this.recipesService.getAllRecipes(page,limit).subscribe({
      next:(data) =>{
        this.recipesList = data.docs;
        this.totalDocs = data.totalDocs;
        //this.pagedList = this.recipesList.slice(0,this.pageSize);

      } ,
      error : (err) => console.log("Error while fetching recipes: ",err)
    });
  }

  loadFilteredData(page:number,limit:number){

    this.recipesService.getRecipesByTitle(this.searchQuerry).subscribe({
      next: (data) =>{
        this.recipesList = data.docs;
        this.totalDocs = data.totalDocs;
        this.selectedTag = "";

      },
      error : (err) => console.log("Error while fetching filtered recipes ", err )
    });


  }

  loadTagData(tag:string,page:number,limit:number){
    this.recipesService.getTagResults(tag).subscribe({
      next: (data) =>{
        this.recipesList = data.docs;
        this.totalDocs = data.totalDocs;
        this.selectedTag = tag;

      },
      error : (err) => console.log("Error while fetching filtered recipes ", err )
    });
  }

  loadFilteredData2(o:any){
    this.recipesService.getFilteredRecipes(o);
  }


  clearTag(){
    this.selectedTag = '';
    this.loadData(this.page, this.limit);

  }

  openNewRecipeDialog(){

    const dialogRef = this.dialog.open(NewRecipeDialogComponent,{
      width:'500px',
    });
    dialogRef.afterClosed().subscribe(result =>{
      if(result === 'refresh'){
        this.loadData(this.page,this.limit);

      }
    });

  }
  applyFilters(){

    this.recipesService.getFilteredRecipes(this.filterForm.value).subscribe({
      next: (data) => {

        console.log(data);
        this.recipesList = data.docs;
        this.totalDocs = data.totalDocs;
        
      },
      error : (err) => {
        console.log(err);
        console.log("Error while fetching filtered recipes");
      }
    })
  }
  
}
