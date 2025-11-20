// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");
// const Product = require("./model/Product");
// const ContactUs = require("./model/ContactUs");
// const Admin = require("./model/Admin");
// const Customer = require("./model/Customer.js");
// const Cart = require("./model/Cart.js");
// const bodyparser = require("body-parser");

// // Connect to MongoDB database
// mongoose.connect("mongodb://localhost:27017/tiles").then(
//     () => {
//         const app = express();
//         app.use(express.json());
//         app.use(cors());
//         app.use(bodyparser.urlencoded({ extended: false }))

//         // Product collection (table) REST API
//         // Get all products
//         app.get("/products", async (req, res) => {
//             const data = await Product.find();
//             res.send(data);
//         });

//         // Get a single product by ID
//         app.get("/product/:id", async (req, res) => {
//             const data = await Product.findOne({ _id: req.params.id });
//             res.send(data);
//         });

//         // Delete a product by ID
//         app.delete("/product/:id", async (req, res) => {
//             const data = await Product.deleteOne({ _id: req.params.id });
//             res.send(data);
//         });

//         // Create a new product
//         app.post("/product", async (req, res) => {
//             const pr = new Product();
//             // pr._id=req.body._id;
//             pr.tname = req.body.tname;
//             pr.timage = req.body.timage;
//             pr.tdescription = req.body.tdescription;
//             pr.tsize = req.body.tsize;
//             pr.tpriceperbox = req.body.tpriceperbox;
//             pr.tquantityperbox = req.body.tquantityperbox;
//             pr.tcatagory = req.body.tcatagory;
//             const data = await pr.save();
//             res.send(data);
//         });

//         // Update an existing product by ID
//         app.put("/product/:id", async (req, res) => {
//             const data = await Product.findOne({ _id: req.params.id });
//             // data._id=req.body._id;
//             data.tname = req.body.tname;
//             data.timage = req.body.timage;
//             data.tdescription = req.body.tdescription;
//             data.tsize = req.body.tsize;
//             data.tpriceperbox = req.body.tpriceperbox;
//             data.tquantityperbox = req.body.tquantityperbox;
//             data.tcatagory = req.body.tcatagory;
//             await data.save();
//             res.send(data);
//         });

//         //admin api
//         app.get("/admins", async (req, res) => {
//             const data = await Admin.find();
//             res.send(data);
//         });

//         // Get a single admin by ID
//         app.get("/admin/:id", async (req, res) => {
//             const data = await Admin.findOne({ _id: req.params.id });
//             res.send(data);
//         });

//         // Delete an admin by ID
//         app.delete("/admin/:id", async (req, res) => {
//             const data = await Contact.deleteOne({ _id: req.params.id });
//             res.send(data);
//         });

//         // Create a new admin
//         app.post("/admin", async (req, res) => {
//             const ad = new Admin();
//             ad.email = req.body.email;
//             ad.password = req.body.password;
//             const data = await ad.save();
//             res.send(data);
//         });

//         // Customer login API

//         // Register a new customer
//         app.post('/register', (req, res) => {
//             // To post / insert data into database

//             const { email, password } = req.body;

//             // Check if customer already exists
//             Customer.findOne({ email: email })
//                 .then(user => {
//                     if (user) {
//                         res.json("Already registered")
//                     }
//                     else {
//                         Customer.create(req.body)
//                             .then(log_reg_form => res.json(log_reg_form))
//                             .catch(err => res.json(err))
//                     }
//                 })

//         })

//             // Login an existing customer
//         app.post('/login', (req, res) => {
//             // To find record from the database
//             const { email, password } = req.body;

//             // Find customer by email
//             Customer.findOne({ email: email })
//                 .then(user => {
//                     if (user) {
//                         // If user found then these 2 cases
//                         if (user.password === password) {
//                             res.json("Success");
//                         }
//                         else {
//                             res.json("Wrong password");
//                         }
//                     }
//                     // If user not found then 
//                     else {
//                         res.json("No records found! ");
//                     }
//                 })
//         })

//         // Contact us API
//         app.post("/contact", async (req, res) => {
//             try {
                    
//                 // Extract name, email, and message from request body
//                 const { name, email, message } = req.body;

//                 // Create a new contact us entry
//                 const newEntry = new ContactUs({ name, email, message });

//                 // Save the new entry to the database
//                 await newEntry.save();

//                 // Send a success message
//                 res.status(201).send("Message received successfully!");
//             } catch (error) {
//                 // Send an error message if something goes wrong
//                 res.status(500).send("Error saving message to database.");
//             }
//         });

//         app.listen(3003, () => {
//             console.log("server started at @3003");
//         })
//     }
// )

// -------------------------------

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Product = require("./model/Product");
const ContactUs = require("./model/ContactUs");
const Admin = require("./model/Admin");
const Customer = require("./model/Customer");
const Cart = require("./model/Cart");
const bodyparser = require("body-parser");

// Connect to MongoDB database
mongoose.connect("mongodb://localhost:27017/tiles").then(
    () => {
        const app = express();
        app.use(express.json());
        app.use(cors());
        app.use(bodyparser.urlencoded({ extended: false }));

        // --- Product APIs ---
        app.get("/products", async (req, res) => {
            const data = await Product.find();
            res.send(data);
        });

        app.get("/product/:id", async (req, res) => {
            const data = await Product.findOne({ _id: req.params.id });
            res.send(data);
        });

        app.post("/product", async (req, res) => {
            const pr = new Product(req.body);
            const data = await pr.save();
            res.send(data);
        });

        app.put("/product/:id", async (req, res) => {
            const data = await Product.findOneAndUpdate(
                { _id: req.params.id },
                req.body,
                { new: true }
            );
            res.send(data);
        });

        app.delete("/product/:id", async (req, res) => {
            const data = await Product.deleteOne({ _id: req.params.id });
            res.send(data);
        });

        // --- Admin APIs ---
        app.get("/admins", async (req, res) => {
            const data = await Admin.find();
            res.send(data);
        });

        app.get("/admin/:id", async (req, res) => {
            const data = await Admin.findOne({ _id: req.params.id });
            res.send(data);
        });

        app.post("/admin", async (req, res) => {
            const ad = new Admin(req.body);
            const data = await ad.save();
            res.send(data);
        });

        app.delete("/admin/:id", async (req, res) => {
            const data = await Admin.deleteOne({ _id: req.params.id });
            res.send(data);
        });

        // --- Customer APIs ---
        app.post('/register', async (req, res) => {
            const { email, password } = req.body;
            const existingUser = await Customer.findOne({ email });
            if (existingUser) {
                return res.status(400).json("Already registered");
            }
            const customer = new Customer(req.body);
            const data = await customer.save();
            res.send(data);
        });

        // --- Login API Update ---  
        app.post('/login', async (req, res) => {
            const { email, password } = req.body;
            const user = await Customer.findOne({ email });

            if (!user) {
                return res.status(404).json({ message: "No records found!" });
            }
            
            // Check password
            if (user.password === password) {
                // Successful login, send customer data (including role if needed)
                return res.json({ message: "Success", role: "customer" });
            } else {
                return res.status(400).json({ message: "Wrong password" });
            }
        });

        // --- Contact Us API ---
        app.post("/contact", async (req, res) => {
            try {
                const newEntry = new ContactUs(req.body);
                await newEntry.save();
                res.status(201).send("Message received successfully!");
            } catch (error) {
                res.status(500).send("Error saving message to database.");
            }
        });

        // --- Cart APIs ---
        // Add a product to the cart
        app.post("/cart", async (req, res) => {
            try {
                const { tname, timage, tdescription, tsize, tpriceperbox, tcatagory, tquantity } = req.body;

                // Create a new cart entry
                const cartItem = new Cart({
                    tname,
                    timage,
                    tdescription,
                    tsize,
                    tpriceperbox,
                    tcatagory,
                    tquantity,
                });

                const data = await cartItem.save();
                res.status(201).send(data);
            } catch (error) {
                res.status(500).send("Error adding item to the cart.");
            }
        });

        // Get all items in the cart
        app.get("/cart", async (req, res) => {
            try {
                const data = await Cart.find(); // Fetch all cart items
                res.status(200).json(data);
            } catch (error) {
                res.status(500).json({ message: "Failed to fetch cart data" });
            }
        });

        // Delete an item from the cart by ID
        app.delete("/cart/:id", async (req, res) => {
            try {
                const data = await Cart.deleteOne({ _id: req.params.id });
                res.send(data);
            } catch (error) {
                res.status(500).send("Error removing item from the cart.");
            }
        });

        app.listen(3003, () => {
            console.log("Server started at @3003");
        });
    }
);
