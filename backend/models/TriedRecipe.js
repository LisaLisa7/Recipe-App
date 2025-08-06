const mongoose = require('mongoose');
const mongoosePaginate = require('mongoose-paginate-v2');

const triedRecipeSchema = new mongoose.Schema({
    recipeId: {type: mongoose.Schema.Types.ObjectId, ref : 'Recipe',required :true},
    feedback : String,
    rating: Number,
    success : Boolean
},{timestamps:true});

triedRecipeSchema.plugin(mongoosePaginate);

module.exports = mongoose.model('TriedRecipe',triedRecipeSchema);