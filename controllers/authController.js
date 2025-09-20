const jwt = require("jsonwebtoken")
const userModel = require("../models/user-model");
const {generateToken} = require("../utils/generateToken")
const bcrypt = require("bcrypt");



module.exports.registerController = async (req, res) => {
  try {
    const { email, password, fullname,contact } = req.body;
    const checkForAlreadyUser = await userModel.findOne({
        email: email
    })
    if(checkForAlreadyUser){
        req.flash("error","you are already registered with this gmail!")
        return res.redirect("/");
    }
    bcrypt.genSalt(10, (err, salt) => {
      bcrypt.hash(password, salt, async (err, hash) => {
        if(err) res.send(err.message)
        else{
        const user = await userModel.create({
          fullname: fullname,
          email: email,
          contact: contact,
          password: hash,
        });
        const token = generateToken(user);
        res.cookie("token",token)
        res.redirect("/shop")

    }
      });
    });
  } catch (error) {
    console.log(error.message);
  }
}

module.exports.loginController = async (req,res) => {
    const { email , password } = req.body;
    const userWithSameEmail = await userModel.findOne({
        email:email
    })
    if(!userWithSameEmail){
         req.flash("error","Email or password incorrect!")
         return res.redirect("/")
    }else{
        bcrypt.compare(password,userWithSameEmail.password,(err,result) => {
            if(result){
                const token = generateToken(userWithSameEmail);
                res.cookie("token",token)
                return res.redirect("/shop")
            }else{
                req.flash("error","Email or password incorrect!")
                return res.redirect("/")
            }
        });

    }
} 

module.exports.logoutController = async (req,res) => {
   res.cookie("token","")
   res.redirect("/")
}