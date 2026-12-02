const express = require('express');
const router = express.Router();

const {
    addStudent
}=require('../controllers/studentController');

//add student route

router.post('/', addStudent);

module.exports = router;
