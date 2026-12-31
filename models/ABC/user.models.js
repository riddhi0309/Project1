const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
    {
        username: {
            type: String,
            required: true
        },
        
        email: {
            type: String,
            required: true,
            unique: true
        },

        password: {
            type: String,
            required: true,
            unique: true
        },

        phone: {
            type: String
        },

        role: {
            type: ["staff","admin"],
            required: true
        }
    }, {timestamps: true}
);

module.exports = mongoose.model("User", userSchema);