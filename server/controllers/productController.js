const Product = require('../models/Product'); // Imports the Product Mongoose model you defined in models/Product.js.
//Bcz we need model to query, create, update, or delete product documents in MongoDB.

//create a new product
exports.createProduct = async(req, res) => { //Exposes this function so other files (routes) can import and call it.Declares an asynchronous function that receives the Express request and response objects.
    try {
        const product = await Product.create(req.body); //Product.create(...) tells Mongoose to insert a new product document into the DB. req.body is the JSON payload sent by the client (must have middleware express.json() to populate it). await pauses until the database operation completes, returning the created document.
        res.status(201).json({success: true, data:product}); //Sends back HTTP 201 Created with the created product in JSON. The success: true is a common API pattern.
    } catch (error) {
        res.status(500).json({success: false, message: 'Server Error'}); //If anything fails (validation, DB down, etc.), return HTTP 500 Internal Server Error and include the error message.
    }    
}; //Using async/await + try/catch keeps async code readable and ensures the server always responds (no unhandled promise rejections).

//get all products
exports.getProducts = async(req,res) => {
    try {
        const products = await Product.find(); //Mongoose method to fetch documents. Without arguments it returns all products.//waits for the DB query.
        res.status(200).json({success: true, data: products}); //Success response code 200 OK with the list of products.
    } catch (error) {
        res.status (500).json({sucess: false, messages: 'Server Error'});
        
    }
}; //Simple listing endpoint. You could later add filters, pagination, sorting by passing options into find().

//get a single product by ID
exports.getProductById = async (req, res) => {
    try {
        const products = await Product.findById(req.params.id); //When route is /api/products/:id, Express fills req.params.id with that :id value.
        if(!products)
            return res.status(400).json({sucess: false, message: 'Product not found'}); // If no document found, return HTTP 404 Not Found and stop executing (the return prevents the later res.status(200)).

        res.status(200).json({success: true, data: products}); //Otherwise, send 200 OK and the product.
    } catch (error) {
        res.status(500).json({success: false, message: error.message});
    }
};

//update a product by ID
exports.updateProduct = async (req, res) => {
    try {
        const updated = await Product.findByIdAndUpdate(req.params.id, req.body, { 
            new:true,
        }); //Mongoose method to find a document by ID and update it with new data. req.body has the updated fields. The new:true option makes it return the updated document.
    
        if(!updated)
            return res.status(404).json({sucess: false, message:'Product not found'});

        res.status(200).json({success: true, data : updated}); 
    } catch (error) {
        res.status(500).json({sucess: false, message: error.message});
    }

};

//delete a product by ID
exports.deleteProduct = async (req, res) => {
    try {
        const deleted = await Product.findByIdAndDelete(req.params.id);

        if(!deleted)
            return res.status(404).json({success: false, message: 'Product not found'});

        res.status(200).json({sucess: true, data: deleted});
    } catch (error) {
        res.status(500).json({sucess: false, message: error.message});
    }
};

