const User = require('../models/user.model');

const registerUser = async(req,res) => {
    try{
        const user = await User.create(req.body);

        return res.json({
            newUser: user
        });
    }
    catch(error){
        res.status(500).json({
            error: error.message
        });
    }
}

const loginUser = async(req,res) => {

    const {email} = req.body;

    try{
        const user = await User.findOne({email});

        if(!user) return res.json({
            message: `User doesn't exist!`
        });

        res.json({
            message: `Logged in!`
        });
    }
    catch(error){
        res.status(500).json({
            error: error.message
        });
    }
}

module.exports = {
    registerUser,
    loginUser
};