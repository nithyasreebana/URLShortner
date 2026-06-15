const express = require("express");
const router = express.Router();

//const controller = require("../controllers/user");

//console.log("Controller:", controller);

const controller = require("../controllers/user");



router.post("/signup", controller.handleUserSignup);
router.post("/login", controller.handleUserLogin);

module.exports = router;