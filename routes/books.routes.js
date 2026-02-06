const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth.middleware');
const books = require('../services/books.service');

router.use(auth);

router.get('/', (req, res) => {
    let results = books;

    const { title, author, publish_date } = req.query;

    if (title) {
        results = results.filter(b => 
            b.title.toLowerCase().includes(title.toLowerCase())
        );
    }

    if (author) {
        results.results.filter(b => 
            b.author.toLowerCase().includes(author.toLowerCase())
        );
    }

    if (publish_date) {
        results = results.filter(b => 
            b.publish_date === publish_date
        );
    }

    res.json(results);
});

router.get('/:id', (req, res) => {
    const book = books.find(b => b.id === Number(req.params.id));

    if (!book) {
        return res.status(404).json({ error: 'Book not found' });
    }
    
    res.json(book);
});

router.post('/', (req, res) => {
    const { title, author, publish_date } = req.body;

    if (!title || !author) {
        return res.status(400).json({
            error: "Title and author are required"
        });
    }

    const newBook = {
        id: books.length + 1,
        title,
        author,
        publish_date
    };

    books.push(newBook);
    res.status(201).json(newBook);
});

router.put('/:id', (req, res) => {
    const id = Number(req.params.id);
    const { title, author, publish_date } = req.body;

    if (!id) {
        return res.status(400).json({ error: "Invalid ID "});
    }

    if (!title || !author) {
        return res.status(400).json({
            error: "Title and author are required"
        });
    }

    const book = books.find(b => b.id === id);

    if (!book) {
        return res.status(404).json(null);
    }

    book.title = title;
    book.author = author;
    book.publish_date = publish_date;

    res.json(book);
});

router.delete('/:id', (req, res) => {
    const id = Number(req.params.id);

    if (!id) {
        return res.status(400).json({ error: "Invalid ID"});
    }

    const index = books.findIndex(b => b.id === id);

    if (index === -1) {
        return res.status(404).json(null);
    }

    const deletedBook = books.splice(index, 1)[0];
    res.json(deletedBook);
});

module.exports = router;