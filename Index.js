const express = require('express');
const cors = require('cors');
const bcrypt = require('bcrypt');
const mongoose = require('mongoose'); // Import Mongoose
const dotenv = require('dotenv');
const User = require('./Model/User');
const Post = require('./Model/Post');

dotenv.config();
const app = express();

// --- DATABASE CONNECTION ---
// Use Mongoose to connect, not MongoClient
mongoose.connect(process.env.DATABASE_URL)
    .then(() => {
        console.log("MongoDB successfully Connected (via Mongoose)");
    })
    .catch((err) => {
        console.error("Error while Connecting to database:", err.message);
    });

// --- MIDDLEWARE ---
app.use(cors({ origin: '*' }));
app.use(express.json());
app.use(express.urlencoded({ extended: true, limit: '5MB' }));

// --- ROUTES ---

app.post('/RegisterUser', async (req, res) => {
    console.log(req.body);
    const { fullname, email, password } = req.body;
    if (!fullname || !email || !password) {
        // Add 'return' to stop execution
        return res.status(400).json({ message: "All fields are required" });
    }
    try {
        const existinguser = await User.findOne({ email });
        if (existinguser) {
            // Add 'return' to stop execution
            return res.status(400).json({ message: "Email Already exist" });
        }
        let hashpassword = await bcrypt.hash(password, 10);
        const newuser = new User({ fullname, email, password: hashpassword });
        await newuser.save();
        
        // Send 201 (Created) for a new resource
        res.status(201).json({ message: "User Successfully Registered" });
    } catch (err) {
        console.error(err); // Log the actual error
        res.status(500).json({ message: "Internal Server Error" });
    }
});

app.post('/loginUser', async (req, res) => {
    console.log(req.body);
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ message: "All fields are required" });
    }
    try {
        // 1. Find the user by their email
        const user = await User.findOne({ email });
        if (!user) {
            // User not found, send generic error
            return res.status(400).send("Invalid email or password");
        }

        // 2. Compare the provided password with the user's stored hash
        const success = await bcrypt.compare(password, user.password);
        if (!success) {
            // Password does not match, send generic error
            return res.status(400).send("Invalid email or password");
        }

        // 3. If both pass, login is successful
        res.status(200).send("User Successfully Logged In");
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Internal Server Error" });
    }
});

app.post('/NewPost', async (req, res) => {
    console.log(req.body);
    const { title, description } = req.body;
    if (!title || !description) {
        return res.status(400).send("All fields are Required to post your day");
    }
    try {
        // 1. Create the new post
        const newpost = new Post({ title, description });
        
        // 2. Save the post to the database *first*
        await newpost.save();

        // 3. Send the success response *after* it's saved
        res.status(201).json({ message: "Post successfully created" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Internal Server Error" });
    }
});

// Corrected app.listen callback
app.listen(3000, () => {
    console.log("Server is running at port 3000");
});