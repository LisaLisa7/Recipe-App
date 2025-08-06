import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Recipe } from '../interfaces/recipe';
import { ShoppingItem } from '../interfaces/shoppingItem';
import { TriedRecipe } from '../interfaces/triedRecipe';
import { PlannedRecipe } from '../interfaces/plannedRecipe';

@Injectable({
  providedIn: 'root'
})
export class RecipesService {

  private baseURL = 'http://127.0.0.1:3000/api/recipes';

  constructor(private http: HttpClient) { }

  getAllRecipes(page:number,limit:number):Observable<any>{

    return this.http.get<any>(this.baseURL+`?page=${page}&limit=${limit}`);
  }

  getAllPlannedRecipes(page=1,limit=10):Observable<PlannedRecipe[]>{
    return this.http.get<PlannedRecipe[]>(this.baseURL+`/planned`);
  }

  getAllTriedRecipes(page=1,limit=10):Observable<any>{
    return this.http.get<any>(this.baseURL+`/tried`+`?page=${page}&limit=${limit}`);
  }

  
  getShoppingList():Observable<ShoppingItem[]>{
    return this.http.get<ShoppingItem[]>('http://127.0.0.1:3000/api/shopping');

  }


  getRecipesByTitle(searchQuerry:string,page=1,limit=10):Observable<any>{
    return this.http.get<any>(this.baseURL+`/search?title=${searchQuerry}&page=${page}&limit=${limit}`);
  }

  getTagResults(tag:string,page=1,limit=10):Observable<any>{
    return this.http.get<any>(this.baseURL+`/tags?tag=${tag}&page=${page}&limit=${limit}`);
  }

  getFilteredRecipes(o:any, page=1, limit=10):Observable<any>{
    return this.http.post<any>(this.baseURL+`/filter?page=${page}&limit=${limit}`,o);
  }


  getRecipeById(id:string):Observable<Recipe>{

    return this.http.get<Recipe>(this.baseURL + `/${id}`);
  }

  getFavourites():Observable<Recipe[]>{
    console.log(this.baseURL+'/favs');
    
    return this.http.get<Recipe[]>(this.baseURL+'/favs');
  }


  postRecipe(recipe:Recipe):Observable<Recipe>{
    return this.http.post<Recipe>(this.baseURL,recipe);
  }

  // planned
  postPlannedRecipe(id:string):Observable<string>{
    return this.http.post<string>(this.baseURL+'/plan',{"recipeId" : id, done : false});
  }

  // tried
  postTriedRecipe(recipe:Partial<TriedRecipe>):Observable<Partial<TriedRecipe>>{

    return this.http.post<Partial<TriedRecipe>>(this.baseURL+'/tried',recipe);
  }

  deleteRecipe(id:string):Observable<string>{
    return this.http.delete<string>(this.baseURL + `/${id}`);
  }

  deletePlannedRecipe(id:string):Observable<string>{
    return this.http.delete<string>(this.baseURL+`/planned/${id}`);
  }

  deleteTriedRecipe(id:string):Observable<string>{
    return this.http.delete<string>(this.baseURL+`/tried/${id}`);
  }

  updateRecipe(id:string, data:any):Observable<Recipe>{
    return this.http.patch<Recipe>(this.baseURL+`/${id}`,data);

  }

  updatePlannedRecipe(id:string):Observable<PlannedRecipe>{
    return this.http.patch<PlannedRecipe>(this.baseURL+`/planned/${id}`,{"done" : true});
  }

  updateTriedRecipe(id:string,data: Partial<TriedRecipe>):Observable<TriedRecipe>{
    return this.http.patch<TriedRecipe>(this.baseURL+`/tried/${id}`,data);
  }


  uploadImage(file: File): Observable<{ imageUrl: string }> {
    const formData = new FormData();
    formData.append('image', file);
    return this.http.post<{ imageUrl: string }>('http://localhost:3000/api/upload-image', formData);
  }



}
