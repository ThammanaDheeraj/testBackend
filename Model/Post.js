const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    }
    // You might want to link this to a user later:
    // author: {
    //     type: mongoose.Schema.Types.ObjectId,
    //     ref: 'User'
    // }
}, { timestamps: true });

const Post = mongoose.model('Post', postSchema);
module.exports = Post;