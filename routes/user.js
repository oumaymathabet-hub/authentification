const express=require("express");
const router = express.Router;
const bcrypt=require("bcrypt")
const User= require;

router.get("/",(req, res) => {
    res.send("hello world");


});

// Register
router.post("/register", (req,res)=>{
    const {name,lastName,email, password } = req.body;
    try {
        const newUser= new User({name,lastName,email,password})
        
        const salt = 10;
        const genSalt = await bcrypt.genSalt(salt);
        const hashedPassword = bcrypt.hash(password, genSalt)
        console.log(hashedPassword);
        
        
        
        //save the user 
    await newUser.save();
    res.statuts(200).send({ newUser,msg: user is saved })
    } catch (error) {
res.status(500).send("can not save the user")
    }
});


module.exports = router;