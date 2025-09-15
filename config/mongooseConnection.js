const mongoose = require("mongoose")

// file to connect project with the database....

mongoose.connect("mongodb://127.0.0.1:27017/bagpack")
.then(() =>{
    console.log("DB connected!")
})
.catch((error) => {
    console.log(error)
})

module.exports = mongoose.connect

