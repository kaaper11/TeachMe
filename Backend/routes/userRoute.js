const User = require('../models/Users')
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const middleware = require("../middlewares/authMiddleware.js");
const router = require("express").Router();

router.post("/register", async (req, res) => {
    const { email, password, firstName, lastName } = req.body;

    if (!email || !password || !firstName || !lastName) {
        return res.status(400).json({ message: "All fields are required" });
    }


    try{
        const user = await User.findOne({ email : email });
        if (user) {
            return res.status(400).json({message: "Account already exists!"});
        }

        const newUser = new User({
            email,
            password,
            firstName,
            lastName,
        })
        await newUser.save();

        return res.status(201).json({message: "Your account has been registered, now you can login!"});
    }catch(err){
        console.log(err)
        return res.status(500).json({error: err.message});
    }
})



router.post("/login", async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({email: email});
        if (!user) {
            return res.status(400).json({message: "User not found, check your email!"});
        }

        if (await bcrypt.compare(password, user.password)) {
            const token_Access = jwt.sign({
                    userId: user._id, role: user.role, vac: user.vac
                },
                process.env.JWT_SECRET,
                {expiresIn: "7d"}
            )
            if(user.firstLogin){
                await User.findOneAndUpdate({email : user.email}, {firstLogin : false})
                return res.json({token: token_Access, what: true});
            }

            res.json({token: token_Access})
        } else {
            return res.status(400).json({message: "Password don't match!"});
        }
    } catch (error) {
        console.log(error);
        res.status(500).json({error: error.message});
    }
})



router.get('/name' ,middleware, async (req, res) => {
    try{
        const user = await User.findById(req.user.userId);
        if (!user) {
            return res.status(400).json({message: "User not found!"});
        }
        res.json(user);
    }catch(err){
        return res.status(500).json({error: err.message});
    }
})

router.put('/what' , middleware, async (req, res) => {
    const {vac} = req.body;


    try{
        await User.findByIdAndUpdate(req.user.userId, {vac: vac})
        res.status(200).json({message: "Account already exists!"});
    }catch(err){
        return res.status(500).json({error: err.message});
    }
})

module.exports = router;
