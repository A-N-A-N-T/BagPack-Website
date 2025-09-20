const express = require("express")
const ownerModel = require("../models/ownerModel")
const router = express.Router()



if(process.env.NODE_ENV === "development"){
    router.post("/create",async (req,res) =>{
        let findOwner = await ownerModel.find();
        if(findOwner.length > 0){
            res.status(500).send("You don't have permissions to create a new owner.")
        }
        const { fullname , email , password , gstin } = req.body;
        let createdOwner = await ownerModel.create({
            fullname,
            email,
            password,
            gstin,
        })
        res.status(200).send(createdOwner)
    })
}




router.get("/admin",(req,res) => {

    let success = req.flash("success");
    res.render("owner",{ success })
})

router.post("/admin",(req,res) => {
    const { password , ownerName } = req.body;
    let owner = "tushar";
    let pswd = "989153";
    if(owner === ownerName && pswd === password ){
        let success = req.flash("success");
        return res.render("createproducts",{ success,flag:false });
    }else{
        let success = req.flash("You are not a owner of this website!")
        return res.render("owner",{ success })
    }

})


module.exports = router;

