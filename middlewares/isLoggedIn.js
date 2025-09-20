const jwt = require("jsonwebtoken");
const userModel = require("../models/user-model");


module.exports.isLoggedIn = async (req,res,next) => {
    if(!req.cookies.token){
        req.flash("error","you need to login first!")
        return res.redirect("/");
    }
    try {
        const valueFromToken = jwt.verify(req.cookies.token,process.env.JWT_KEY);
        const user = await userModel.findOne({email: valueFromToken.email}).select("-password");
        req.user = user;
        next();

    } catch (err) {
        console.log(err)
        req.flash("error","Something went wrong1!")
        res.redirect("/");
    }
}