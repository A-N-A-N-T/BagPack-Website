const express = require("express");
const expressSession = require("express-session");
const flash = require("connect-flash");
const app = express();
const port = 5050;

// Require routers
const indexRouter = require("./routes/index");
const ownerRouter = require("./routes/ownerRouter");
const userRouter = require("./routes/userRouter");
const productRouter = require("./routes/productRouter");

require("dotenv").config(); // By this we can now able to get all the variable defined in the env file

// Requiring data bases...

const db = require("./config/mongooseConnection");

const cookieParser = require("cookie-parser");
const path = require("path");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(
  expressSession({  
    resave: false,
    saveUninitialized: false,
    secret: process.env.EXPRESS_SESSION_SECRET,
  })
);
app.use(flash());
app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");

// Routes
app.use("/", indexRouter);
app.use("/owner", ownerRouter);
app.use("/users", userRouter);
app.use("/products", productRouter);

app.listen(port, () => {
  console.log(`Server Started at ${port}`);
});
