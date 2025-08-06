const Recipe = require('../models/Recipe');
const PlannedRecipe = require('../models/PlannedRecipe');
const TriedRecipe = require('../models/TriedRecipe');

const authRoutes = require('../routes/authRoutes');
const { default: mongoose } = require('mongoose');
const authenticateToken = authRoutes.f;

//  Create
exports.createRecipe = async (req,res) => {
    try{
        const recipe = new Recipe({...req.body,owner:req.user.id});
        const saved = await recipe.save();
        res.status(201).json(saved);
    } catch(err){
        res.status(400).json({error : err.message});
    }
};

exports.createPlannedRecipe = async ( req,res)=>{
    try{
        const recipe = new PlannedRecipe(req.body);
        const saved = await recipe.save();
        res.status(201).json(saved);

    }
    catch(err)
    {
        res.status(400).json({err: err.message});

    }
}

exports.createTriedRecipe = async (req,res) => {

    try{

        const trial = new TriedRecipe(req.body);
        const saved = await trial.save();
        res.status(201).json(saved);

    }
    catch(err){
        res.status(400).json({error: err.message});
    }

}

// Read


exports.getAllRecipes = async (req,res) => {
    try{
        const {page,limit} = req.query;
        //console.log(`page ${page} and limit ${limit}`);
        if(page&&limit)
        {
            console.log("Paginated!");
            //console.log(req.query);
            const options = {page,limit};
            console.log(req.user.id);
            const result = await Recipe.paginate({owner: req.user.id},options);
            if(!result)
                return res.status(204).json({message:"No results"});
            
            res.json(result);
        }
        else
        {
            const recipes = await Recipe.find();
            res.json(recipes);
        }
        
    }
    catch ( err ){
        res.status(500).json({error: err.message});
    }
};


exports.getAllPlannedRecipes = async(req,res)=>{
    try{
        //

        const owner = new mongoose.Types.ObjectId(req.user.id);
        console.log(owner);
        console.log("before");

        
        const results2 = await PlannedRecipe.aggregate([
            {
                $match : {done: false}
            },
            {
                $lookup : {
                    from: 'recipes',
                    localField: 'recipeId',
                    foreignField: '_id',
                    as: 'recipe'
                }
            },
            {
                $unwind: {
                    path: '$recipe',
                    preserveNullAndEmptyArrays : true
                }
            },
            
            {
                $match : {
                    'recipe.owner' : owner
                }
            },
            {
                $project: {
                    _id : 1,
                    done: 1,
                    recipeId: '$recipe._id',
                    title: {$ifNull: ['$recipe.title','']},
                    description: {$ifNull : ['$recipe.description','']},
                    

                }
            }
        ]);
        console.log("after");
        console.log(results2);

        if(!results2)
            return res.status(204).json({"message": "no recipe found"});
        res.json(results2);
        
        /*

        // prima varianta de nu mergea per useri 

        const r = await PlannedRecipe.find({done : false}).populate('recipeId');

        const transformed = r.map( doc =>{
            const o = doc.toObject();

            return {
                _id : o._id,
                done : o.done,
                recipeId : o.recipeId?._id || null,
                title: o.recipeId?.title || '',
                description : o.recipeId?.description || ''

            };
        });

        //console.log(transformed);

        //const fullRecipes = [...r,r.map(plan => plan.recipeId)];  

        
        if(!transformed)
            return res.status(204).json({"message":"no recipe found"});
        res.json(transformed);
        */
        
        

    }
    catch(err){

        res.status(500).json({error: err.message});
    }
}

exports.getAllTriedRecipes = async(req,res)=>{
    try{


        const{page,limit} = req.query;

        // come back to this later
        const owner = new mongoose.Types.ObjectId(req.user.id);
        //console.log(owner);

        if(page&&limit){

            const options = {
                page,
                limit,
                populate : {
                    path: 'recipeId',
                    select: 'title'
                }
            };

            const triedSomething = await TriedRecipe.aggregate([

                {
                    $lookup : {
                        from: 'recipes',
                        localField : 'recipeId',
                        foreignField: '_id',
                        as : 'recipe'
                    }
                },
                {
                    $unwind : {
                        path: '$recipe',
                        preserveNullAndEmptyArrays: false
                    }
                },
                {
                    $match : {
                        'recipe.owner' : owner
                    }
                },
                {
                    $project :{
                        _id : 1,
                        feedback : 1,
                        rating : 1,
                        success : 1,
                        recipeTitle : {$ifNull: ['$recipe.title','']},
                        createdAt: 1
                    }
                },
                
            ]);

            if(!triedSomething)
                return res.status(204).json({message:"Empty list"});


            res.json(triedSomething);

            /*
            const result = await TriedRecipe.paginate({},options);
           

            // e mai mult pt frontend 
            /*
                trb sa facem flat pe subdocumentu recipeId care original e:
                "recipeId" : { _id: "...",
                               "title" : "..."
                }

            /
            const transformedDocs = {
                ...result, // pastram metadatele pt paginate
                docs: result.docs.map(doc => {
                    const plainDoc = doc.toObject(); 
                    return {
                        ...plainDoc,
                        recipeTitle: plainDoc.recipeId?.title,
                        recipeId: plainDoc.recipeId?._id || plainDoc.recipeId 
                    };
                })
            }

            //console.log(transformedDocs);
            

            if(!transformedDocs)
                return res.status(204).json({message:"Empty list"});

           

            res.json(transformedDocs); 
            */
        }
        else{

            const recipes = await TriedRecipe.find();
            res.json(recipes);
        }
    }
    catch(err){
        
        res.status(500).json({errir: err.message});
    }
}


exports.getRecipeById = async(req,res) =>{
    try{
        const recipe = await Recipe.findById(req.params.id);
        if(!recipe){
            return res.status(204).json({message: 'Recipe not found'});
        }
        res.json(recipe);
    }
    catch(err){
        res.status(500).json({error: err.message});
    }
};




exports.getFavouriteRecipes = async(req,res)=>{
    try{
        const owner = new mongoose.Types.ObjectId(req.user.id);

        const recipes = await Recipe.find({favourite : true,owner:owner});
        if(!recipes){
            return res.status(204).json({message: "No favourite recipes"});

        }
        res.json(recipes);
    }
    catch(err){
        res.status(500).json(err.message);
    }
}

exports.findByTitle = async (req,res) =>{
    try{
        const {title,page,limit} = req.query;

        const owner = new mongoose.Types.ObjectId(req.user.id);


        console.log(req.query);
        console.log(title);
        query = {
                title : {$regex : title, $options: 'i'},
                owner : owner
                };

        /*
        if(!title){
            return res.status(400).json({message : 'Querry parameter "title" is required'});
        }
        */
        
        if(page&&limit){
            const options = {page,limit};
            const r = await Recipe.paginate(query,options);

            if(!r)
            {
                return res.status(204).json({message:"No results"});
            }
            res.json(r);

        }
        else
        {
            const recipes = await Recipe.find(query);
            if(!recipes)
                return res.status(204).json({message:"No results"});
            res.json(recipes);
        }
    }
    catch(err){

        res.status(500).json({error:err.message});

    }
}

exports.findFiltered = async ( req,res) => {
    try{
        console.log("called");
        const {page,limit} = req.query;
        const {categories,difficulties} = req.body;
        const owner = new mongoose.Types.ObjectId(req.user.id);


        const query = {};

        if (categories && categories.length > 0) {
        query.category = { $in: categories };
        }

        if (difficulties && difficulties.length > 0) {
            query.difficulty = { $in: difficulties };
        }

        query.owner = owner;

        const options = {page,limit};

        console.log(query);

        const result = await Recipe.paginate(query,options);

        //console.log(result);

        if(!result){

            return res.status(204).json({message:"No results"});
        }
        console.log("dau raspuns");
        res.json(result);


    }
    catch(err){

        res.status(500).json({error:err.message});
    }
}

exports.findByTag = async (req,res) =>{

    try{
        const {tag,page,limit} = req.query;
        const owner = new mongoose.Types.ObjectId(req.user.id);

        const q = {tags : tag,
                   owner : owner
        };
        const options = {page,limit};


        let r;

       if(page&&limit){
            r = await Recipe.paginate(q,options);
       }
       else{
            const r = await Recipe.find(q);
       }
       if(!r)
        {
            res.status(204).json({message:"No collection found"});
        }
        res.json(r);
        
    }
    catch(err){

        res.status(500).json({message : 'Server error'});
    }
}

exports.getPaginatedRecipes = async(req,res)=>{
    try{
        //console.log(req.query);
        const {page } = req.query;
        const { limit } = req.query;

        const owner = new mongoose.Types.ObjectId(req.user.id);


        //console.log(page + " " + limit);

        const options = {page,limit}

        const recipes = await Recipe.paginate({owner:owner},options);
        if(recipes){
            console.log(recipes);
            res.json(recipes);
        }
    }
    catch(err){

        res.status(500).json({message:'Server error'});

    }
}


// Update


exports.updateRecipeById = async(req,res) =>{
    try{

        const updatedRecipe = await Recipe.findByIdAndUpdate(req.params.id,
                                                            {$set: req.body},
                                                            {new : true, runValidators:true});

        if(!updatedRecipe){
            return res.status(404).json({message:"Recipe not found"});
        }

        res.status(200).json(updatedRecipe);


    } catch(err){

        res.status(500).json({message:'server error while patching'});

    }
}

exports.updatePlannedRecipeById = async(req,res) =>{

    try{

        const updatedPlan = await PlannedRecipe.findByIdAndUpdate(req.params.id,
                                                                  {$set: req.body},
                                                                  {new: true, runValidators:true});
        if(!updatedPlan){
            return res.status(204).json({message:"Plan not found!"});
        }
        res.status(200).json(updatedPlan);
    }
    catch(err){
        res.status(500).json({message : 'server error while patching'});
    }
}

exports.updateTriedRecipeById = async(req,res) => {
    try{
        console.log("aici");

        const updatedEntry = await TriedRecipe.findByIdAndUpdate(req.params.id,
                                                                {$set : req.body},
                                                                {new: true, runValidators: true});
        if(updatedEntry){
            return res.status(204).json({message: "Entry not found!"});
        }
        res.status(200).json(updatedEntry);                    
        

    }
    catch(err){
        res.status(500).json({message : 'server error while patching'});

    }
}


// Delete

exports.deleteRecipeById = async(req,res) =>{
    try{
        const recipe = await Recipe.findById(req.params.id);
        if(recipe)
        {
            await recipe.deleteOne();
            res.status(200).json({message:'Recipe deleted'});
        }
        else
            return res.status(204).json({message: 'Recipe not found'});
        /*
        const result = await Recipe.deleteOne({_id : req.params.id});

        if(result.deletedCount === 0)
        {
            return res.status(204).json({message: 'Recipe not found'});
        }
        */

        
    }
    catch(err){
        res.status(500).json({message : 'Server error while deleting recipe'});
    }
};

exports.deletePlannedRecipe = async(req,res) => {
    try{

        const result = await PlannedRecipe.deleteOne({_id: req.params.id});

        if(result.deletedCount === 0)
        {
            return res.status(204).json({message: 'Recipe not found'});
        }
        res.status(200).json({message : 'Recipe deleted'});

    }
    catch(err){

        console.log(err.message);
        res.status(500).json({message : 'Server error while deleting plan'});

    }
}

exports.deleteTriedRecipe = async (req,res) =>{
    try{
        const result = await TriedRecipe.deleteOne({_id : req.params.id});

        if(result.deletedCount === 0)
        {
            return res.status(204).json({message: 'Entry not found'});
        }
        res.status(200).json({message: 'Entry deleted!'});

    }catch(err){

        res.status(500).json({message : 'Server error while deleting entry'});

    }
}



