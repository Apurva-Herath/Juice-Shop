const mongoose = require("mongoose"); //import mongoose so we can create a schema

//create product schema
const productSchema = new mongoose.Schema   ({
    name: {
        type: String,
        required: true
    },

    price : {
        type : Number,
        required : true
    },

    description: {
        type : String
    },

    category: {
        type: String,
        default: 'juice'
    },

    imageUrl: {
        type: String
    },

    //automatically stores the
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Product", productSchema); //export the model so we can use it in other files like routes and controllers

