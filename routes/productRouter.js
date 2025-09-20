const express = require("express")
const router = express.Router()
const upload = require("../config/multerConfig")
const productModel = require("../models/product-model")


router.post("/create",upload.single("image"),async (req,res) => {
    try{const { image,name,price,discount,bgcolor,panelcolor,textcolor } = req.body;
    const product =  await productModel.create({
       image: req.file.buffer,
       name,
       price,
       discount,
       bgColor : bgcolor,
       panelColor : panelcolor,
       textColor : textcolor, 
    })
    req.flash("success","Product is uploaded on the website!")
    res.redirect("/owner/admin")
}catch(err){
    res.send(err.message);
 }
})

module.exports = router;
