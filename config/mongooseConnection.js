const mongoose = require("mongoose")
const config = require("config")
const dgbr = require("debug")("development:mongoose")
// file to connect project with the database....

mongoose.connect(`${config.get("MONGO_URI")}/bagpack`)
.then(() =>{
    dgbr("DB connected!")
})
.catch((error) => {
    dgbr(error)  
})

module.exports = mongoose.connect

