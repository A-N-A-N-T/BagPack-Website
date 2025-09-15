const express = require("express")
const app = express()
const port = 5050


// Require routers

const ownerRouter = require("./routes/ownerRouter")
const userRouter = require("./routes/userRouter")
const productRouter = require("./routes/productRouter")

// Requiring data bases...

const db = require("./config/mongooseConnection")


const cookieParser = require("cookie-parser")
const path = require("path")


app.use(express.json());
app.use(express.urlencoded({extended: true}))
app.use(cookieParser())
app.use(express.static(path.join(__dirname,"public")))
app.set("view engine","ejs")


// Routes

app.use("/owner",ownerRouter)
app.use("/users",userRouter)
app.use("/product",productRouter)

app.listen(port,() => {
    console.log(`Server Started at ${port}`)
})