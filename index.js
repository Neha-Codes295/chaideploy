require('dotenv').config();

const express = require('express');
// import express from 'express';
// diff syntax for commonjs and es modules, we will use commonjs for this project

const app = express();

const port = 4000;

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.get('/linkedin', (req, res)=> {
    res.send('Linkedin Neha');
})

app.get('/login', (req,res) => {
    res.send('<h1>Please login to access this page</h1>')
})
// Not works
// restart server then works
// Hot reload is not working, we can use nodemon for that, install nodemon globally and then use nodemon index.js to start the server, it will automatically restart the server when we make changes to the code

app.listen(process.env.PORT, () => {
    console.log(`Example app listening at http://localhost:${process.env.PORT}`);
});