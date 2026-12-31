const express = require('express')
require('dotenv').config();
const connectDB = require('./db');
const app = express()
const port = 3000

app.get('/', (req, res) => {
    res.send('Staff Management Backend is Created')
});

app.use(express.json());
const User = require('./models/ABC/user.models');
app.post('/users',async (req, res) => {
    try {
        const newUser = new User(req.body);
        await newUser.save();
        res.status(201).json({
            message: 'User Created Successfuly',
            data: newUser
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

const startServer = async () => {
    try {
        await connectDB();

        app.listen(port, () => {
            console.log(`App is listening on port ${port}`);
        });
    } catch (error) {
        console.log("Server Error:", error.message);
    }
};

startServer();
 