const express = require('express');
const router = express.Router();

const {
    addResult,
    getAllResults,
    getResultByRollNumber,
    updateResult,
    deleteResult

} = require('../controllers/resultController');

//add result route
 router.post('/', addResult);
 router.get('/', getAllResults);
 router.get('/:rollNumber', getResultByRollNumber);
 router.put('/:rollNumber', updateResult);
 router.delete('/:rollNumber', deleteResult);

 module.exports = router;
