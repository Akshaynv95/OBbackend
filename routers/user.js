const express = require("express");
const router = express.Router();
const passport = require("passport");
const userController = require("../controllers/UserController")


router.post("/register",userController.userRegister
);

router.post("/login",userController.userLogin);


module.exports = router;
