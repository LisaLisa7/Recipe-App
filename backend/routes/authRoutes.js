const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const authController = require('../controllers/authController');
const SECRET = process.env.JWT_SECRET;


router.post('/register',authController.registerUser);

router.post('/login',authController.loginUser);

router.get('/profile',authenticateToken,(req,res) =>{
    res.json({message:`Hello, ${req.user.username}`});
})

function authenticateToken(req,res,next){

    const authHeader = req.headers['authorization'];
    if(!authHeader)
        return res.sendStatus(401);

    const token = authHeader.split(' ')[1];
    jwt.verify(token,SECRET,(err,user)=>{
        if(err)
            return res.sendStatus(403);
        req.user = user;
        next();
    });
}

module.exports = router;
module.exports.f = authenticateToken;