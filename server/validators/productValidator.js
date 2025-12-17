const { body } = require("express-validator");

exports.productValidationRules = [
    body("name")
        .notEmpty().withMessage("Product name is required")
        .isString().withMessage("Product name must be a string"),

    body("price")
        .notEmpty().withMessage("Price is required")
        .isFloat({ gt: 0 }).withMessage("Price must be a number greater than 0"),

    body("description")
        .optional() 
        .isString().withMessage("Description must be a string"),

    body("category")
        .optional()
        .isString().withMessage("Category must be a string"),

    body("imageUrl")
        .optional()
        .isURL().withMessage("Image URL must be a valid URL"),
];
