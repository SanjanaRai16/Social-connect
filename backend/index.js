//import express from 'express'; //type=module
//type=module allows us to use import instead of require
//type="coommonjs" is the default, which uses require //const express = require('express');
import express from 'express';
import mongoConnection from './db.js';
import dotenv from 'dotenv';
import cors from 'cors'
import authRoutes from './routes/authRoutes.js';
dotenv.config(); // Load environment variables from .env file
const app = express();
app.use(express.json()); 

mongoConnection();//middleware to parse JSON bodies
app.use(cors()); //middleware to enable CORS
const PORT = 7000;


//test api 
app.get('/test', (req, res) => {
  res.send('Hello from the backend!');
});
app.use('/auth', authRoutes);
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
//cors allow to share resourcces between different origins.it connects backend to frontend
