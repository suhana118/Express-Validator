const { body } = require("express-validator");

exports.signupValidation = [
    body("name")
    .notEmpty()
    .withMessage("Name is required"),

    body("email")
    .isEmail()
    .withMessage("Enter a valid email"),

    body("password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters")
];

exports.loginValidation = [
    body("email")
    .isEmail()
    .withMessage("Invalid email"),

    body("password")
    .notEmpty()
    .withMessage("Password is required")
];


// This file only defines  rules.No logic. Clean responsibility.