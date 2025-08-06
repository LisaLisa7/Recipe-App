const mongoose = require('mongoose');
const mongoosePaginate = require('mongoose-paginate-v2');
const PlannedRecipe = require('./PlannedRecipe');
const TriedRecipe = require('./TriedRecipe');

const recipeSchema = new mongoose.Schema({
    title : {type: String, required:true},
    description : String,
    category : String,
    ingredients : [String],
    instructions : [String],
    cookingTime : Number,
    prepTime : Number,
    servingSize : Number,
    calories : Number,
    difficulty :{
        type: String,
        enum:['Easy','Medium','Hard'],
        default: 'Easy',
    },
    tags : [String],
    imageUrl: String,
    favourite: {type:Boolean, default: false},
    owner: {type: mongoose.Schema.Types.ObjectId, ref:'User'}
},{timestamps:true});

recipeSchema.plugin(mongoosePaginate);

recipeSchema.pre('deleteOne',{document : true, query: false}, async function(next) {

    const target = this._id;
    await PlannedRecipe.deleteMany({recipeId : target});
    await TriedRecipe.deleteMany({recipeId : target});
    next();
})

module.exports = mongoose.model('Recipe',recipeSchema);