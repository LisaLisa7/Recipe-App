export interface Recipe {
    _id : string,
    title : string,
    description : string,
    category : string,
    ingredients : string[],
    instructions : string[],
    prepTime : number,
    cookingTime : number,
    servingSize : number,
    calories : number,
    difficulty : 'Easy' | 'Medium' | 'Hard',
    tags : string[],
    imageUrl : string,
    favourite : boolean,

}
