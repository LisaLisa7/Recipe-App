const User = require('../models/User');
const jwt = require('jsonwebtoken');
const SECRET = process.env.JWT_SECRET;

exports.registerUser = async ( req,res) => {
    
    try{

        const user = new User(req.body);
        //console.log(user);
        const saved = await user.save();

        if(saved)
            res.status(201).json({message: 'User created'});

    }
    catch(err){

        if (err.code === 11000) {
      return res.status(400).json({ error: 'Username already in use' });
    }

    console.error('Server error', err);
    res.status(500).json({ error: 'Server error during registration' });
    }
};

exports.loginUser = async (req,res)=>{


    const {username, password} = req.body;

    const user = await User.findOne({username});

    if(!user || !(await user.comparePassword(password)))
    {
        return res.status(401).json({error:'Invalid credentials'});
    }

    const token = jwt.sign({id: user._id,username:user.username},SECRET,{
        expiresIn: '1h'
    });

    const expires = 3600; // o ora in secunde

    res.json({
        idToken : token,
        expiresIn : expires
    });


}