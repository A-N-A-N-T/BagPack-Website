const express = require("express")
const userModel = require("../models/user-model")
const { isLoggedIn } = require("../middlewares/isLoggedIn")
const productModel = require("../models/product-model")
const router = express.Router()



router.get("/",(req,res) => {
    const error = req.flash("error");
 
    res.render("index",{ error, loggedIn: false })  
})

// route for adding the items into cart..

router.get("/addToCart/:id",isLoggedIn,async (req,res) => {
  
    const user = await userModel.findOne({ email:req.user.email })
    user.cart.push(req.params.id);
    await user.save();
    req.flash("success","Added to Cart")
    res.redirect("/shop");
})

// for cart page route

router.get("/cart",isLoggedIn,async (req,res) => {
    const userWithCartValues = await userModel.findOne({ email: req.user.email }).populate("cart")
    res.render("cart",{ userWithCartValues })
})


// route for my account

router.get("/myaccount",isLoggedIn,async (req,res) => {
    const user = await userModel.findOne({ email: req.user.email });
    return res.render("myAcc",{user});
})

router.get("/shop",isLoggedIn,async (req,res) =>{
    const allProducts = await productModel.find();
    const success = req.flash("success")
    return res.render("shop",{ allProducts ,success})
})

module.exports = router;