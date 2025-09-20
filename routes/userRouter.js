const express = require("express");
const { registerController, loginController , logoutController } = require("../controllers/authController");
const router = express.Router();


router.get("/", (req, res) => {
  res.send("hey this is inside user");
});

// Register router

router.post("/register", registerController);

// Login Router

router.post("/login", loginController);

// Logout

router.get("/logout",logoutController)

module.exports = router;
