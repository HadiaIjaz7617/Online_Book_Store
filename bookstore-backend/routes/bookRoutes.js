const express = require('express');
const router = express.Router();

// 👇 Fix this relative path
const BooksData = require('../../src/data/BooksData');

router.get('/BooksData', (req, res) => {

    res.json(BooksData);


});

module.exports = router;
