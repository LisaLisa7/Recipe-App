const mongoose = require('mongoose');

const plannedSchema = new mongoose.Schema({
    recipeId: {type: mongoose.Schema.Types.ObjectId, ref : 'Recipe',required :true},
    done : {type: Boolean, default: false}
});

module.exports = mongoose.model('PlannedRecipe',plannedSchema);
