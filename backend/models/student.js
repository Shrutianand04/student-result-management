const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    rollNumber: {
        type: String,
        required: true,
        unique: true
    },
course: {
    type: String,
    required: true
},
semester: {
    type: Number,
    required: true
}
    
});

const Student = mongoose.model('Student', studentSchema);

module.exports = Student;