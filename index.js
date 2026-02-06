require('dotenv').config();
const express = require('express');
const booksRouter = require('./routes/books.routes');

const app = express();

app.use(express.json());
app.use('/books', booksRouter);

exports.booksApi = app;