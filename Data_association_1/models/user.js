const mongoose = require('mongoose');


mongoose.connect('mongodb://localhost:27017/data_association');

const userSchema = mongoose.Schema({
    name: String,
    email: String,
    post: [
        {
           type: mongoose.Schema.Types.ObjectId,
           ref: 'post'
        }
    ]
});

module.exports = mongoose.model("user", userSchema);