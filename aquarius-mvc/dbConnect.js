'use strict';
const express = require('express');
const Mongoose = require('mongoose');
const app = express();

app.use(express.urlencoded({ extended: true }));

// if the connection fails, try 127.0.0.1 instead of localhost below
const uri = process.env.DB_URI || 
            "mongodb://127.0.0.1/galleryDatabase";

// connect to MongoDB
Mongoose.connect(uri)
 .then(() => console.log('MongoDB Connected'))
 .catch(error => console.log('MongoDB Error:' +error.message));

 // Get default connection
 const db = Mongoose.connection;

 // Bind connection to error event (to get notification of connection errors)
 db.on("error", console.error.bind(console, "MongoDB connection error:"));

 exports.Mongoose = Mongoose;