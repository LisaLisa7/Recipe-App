require('dotenv/config');
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const { default: mongoose } = require('mongoose');
const mongoosePaginate = require('mongoose-paginate-v2');

const app = express();
const PORT = process.env.PORT;

app.use(cors());
app.use(bodyParser.json());


mongoose.connect(process.env.dbURL)
        .then((result) => {
            console.log("Connected to MongoDB");
            app.listen(PORT,() => {
            console.log(`Server running on port ${PORT}`);
            });
            
        })
        .catch((err) =>{
            console.log("Could not connect to MongoDB:",err);
        })

const recipeRoutes = require('./routes/recipeRoutes');
const shoppingListRoutes = require('./routes/shoppingListRoutes');
const authRoutes = require('./routes/authRoutes');

app.use('/api',recipeRoutes);
app.use('/api/shopping',shoppingListRoutes);
app.use('/api/auth',authRoutes);
app.use('/uploads',express.static('uploads'));


app.get('/api/hello',(req,res) => {
    res.json({message : 'hello from backendd'});
});

