require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');

const taskRoutes = require('./routes/task.routes');
const userRoutes = require('./routes/user.routes');

const app = express();
app.use(express.json());

app.use('/tasks',taskRoutes);
app.use('/users',userRoutes);

app.get('/',(req,res)=>{
    res.send(`Hello World!`);
});

const MONGO_URI = process.env.MONGO_URI;
const PORT = process.env.PORT || 5000;

const connectDB = async() => {
    try{
        await mongoose.connect(MONGO_URI);
        console.log(`Connected to MongoDB!`);
    }
    catch(error){
        console.log(`Error connecting to MongoDB: ${error}`);
    }
}

connectDB();

app.listen(PORT, ()=>{
    console.log(`Server is running on port http://localhost:${PORT}`);
});