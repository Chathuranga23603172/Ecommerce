//gIn3Ge9NVkeQPKY6
const express = require('express');
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');
const cors = require('cors');

//create database connection ///
mongoose.connect('mongodb+srv://admin:gIn3Ge9NVkeQPKY6@cluster0.poqqzym.mongodb.net/')
.then(()=>console.log('MongoDB connected'))
.catch((error) => console.log(error));

const app = express();
const PORT = process.env.PORT || 3000;

app.use(
    cors({
        origin : 'http://localhost:5173/',
        methods : ['GET','POST','PUT','DELETE'],
        allowedHeaders: ['Content-Type','Authorization','Cache-Control', 'Expires','pragma'],
        credentials : true
    })
);

app.use(cookieParser());
app.use(express.json());

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
