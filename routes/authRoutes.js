// Validation in Action 

const express = require("express");
const router = express.Router();

const { signup, login } = require("../controllers/authController");
const { signupValidation, loginValidation } = require("../validators/authValidator");
const validate = require("../utils/validate");

//Signup API
router.post(
    "/signup",
    signupValidation,
    validate,
    signup
);

//Login API
router.post(
    "/login",
    loginValidation,
    validate,
    login
);

module.exports = router;