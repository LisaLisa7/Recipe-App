const express = require('express');
const router = express.Router();
const recipeController = require('../controllers/recipeController');
const upload = require('../handlers/pictureUpload');
const authRoutes = require('../routes/authRoutes');
const authenticateToken = authRoutes.f;

router.post('/recipes',authenticateToken,recipeController.createRecipe);
router.post('/recipes/plan',authenticateToken,recipeController.createPlannedRecipe);

router.get('/recipes',authenticateToken,recipeController.getAllRecipes);
router.get('/recipes/favs',authenticateToken,recipeController.getFavouriteRecipes); // nu l pune dupa ruta cu id ca-ti ia favs ca fiind un id :)
router.get('/recipes/search',authenticateToken,recipeController.findByTitle);
router.get('/recipes/tags',authenticateToken,recipeController.findByTag);
router.post('/recipes/filter',authenticateToken,recipeController.findFiltered);

router.get('/recipes/planned',authenticateToken,recipeController.getAllPlannedRecipes);

router.get('/recipes/tried',authenticateToken,recipeController.getAllTriedRecipes);
router.post('/recipes/tried',authenticateToken,recipeController.createTriedRecipe);

router.patch('/recipes/tried/:id',authenticateToken,recipeController.updateTriedRecipeById);
router.delete('/recipes/tried/:id',authenticateToken,recipeController.deleteTriedRecipe);

router.delete('/recipes/planned/:id',authenticateToken,recipeController.deletePlannedRecipe);
router.patch('/recipes/planned/:id',authenticateToken,recipeController.updatePlannedRecipeById);


router.patch('/recipes/:id',authenticateToken,recipeController.updateRecipeById);

router.get('/recipes/:id',authenticateToken,recipeController.getRecipeById);
router.delete('/recipes/:id',authenticateToken,recipeController.deleteRecipeById);


router.post('/upload-image',authenticateToken,upload.single('image'),(req,res) => {
    if(!req.file) return res.status(400).json({message: 'No file uploaded'});

    const imageUrl = `/uploads/${req.file.filename}`;
    res.status(200).json({imageUrl});
});

module.exports = router;