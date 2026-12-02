
const mongoose = require('mongoose');

const resultSchema = new mongoose.Schema({

    rollNumber: {
        type: String,
        required: true
    },

    subjectMarks: {
        type: [Number],
        required: true,
         validate: {
        validator: function (marks) {
            return marks.length === 5 &&
                   marks.every(mark => mark >= 0 && mark <= 100);
        },
        message: 'Exactly 5 subjects marks are required (0-100)'
    }
    },

    totalMarks: {
        type: Number,
        default: 0
    },

    percentage: {
        type: Number,
        default: 0

    },

    grade: {
        type: String,
        default: 'Not Assigned'
    },

    status: {
        type: String,
        default: 'Pending'
    }

});

const Result = mongoose.model('Result', resultSchema);

module.exports = Result;
