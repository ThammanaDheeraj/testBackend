const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    fullname: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true, // Make sure emails are unique
        lowercase: true,
    },
    password: {
        type: String,
        required: true,
    }
}, { timestamps: true }); // Adds createdAt and updatedAt

const User = mongoose.model('User', userSchema);
module.exports = User;