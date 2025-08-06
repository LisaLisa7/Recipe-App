const express = require('express');
const axios = require('axios');
const router = express.Router();
const PlannedRecipe = require('../models/PlannedRecipe');
const Recipe = require('../models/Recipe');
const authRoutes = require('../routes/authRoutes');
const authenticateToken = authRoutes.f;

router.get('/',authenticateToken, async(req,res) =>{

    try{

        const plans = await PlannedRecipe.find({"done" : false}).populate('recipeId');

        const allIngredients = plans.flatMap(plan => plan.recipeId.ingredients);

        const flaskRes = await axios.post('http://localhost:5000/shopping-list',
            {ingredients : allIngredients}
        );

        //console.log(flaskRes.data.shopping_list);
        return res.status(200).json(flaskRes.data.shopping_list);

    }
    catch(err){
        //console.log(err);
        return res.status(500).json({ error: 'Failed to generate shopping list.' });

    }
});

module.exports = router;
