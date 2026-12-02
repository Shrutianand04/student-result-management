
const Student = require('../models/student');

// Add Student
const addStudent = async (req, res) => {
    try {
        const { name, rollNumber, course, semester } = req.body;

        const student = new Student({
            name,
            rollNumber,
            course,
            semester
        });

        await student.save();

        res.status(201).json({
            message: 'Student added successfully',
            student
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};

// Get All Students
const getAllStudents = async (req, res) => {
    try {
        const students = await Student.find();

        res.status(200).json({
            message: 'Students fetched successfully',
            students
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};


// Get Student by Roll Number

const getStudentByRollNumber = async (req, res) => {
    try {
        const { rollNumber } = req.params;

        const student = await Student.findOne({ rollNumber });

        if (!student) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.status(200).json({
            message: 'Student fetched successfully',
            student
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    } 
};


// Update Student

const updateStudent = async (req, res) => {
    try {
        const { rollNumber } = req.params;

        const student = await Student.findOneAndUpdate(
            { rollNumber },
            req.body,
            { new: true, runValidators: true }
        );

        if (!student) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.status(200).json({
            message: 'Student updated successfully',
            student
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};


 // Delete Student

const deleteStudent = async (req, res) => {
    try {
        const { rollNumber } = req.params;

        const student = await Student.findOneAndDelete({ rollNumber });

        if (!student) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.status(200).json({
            message: 'Student deleted successfully',
            student
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};


   

module.exports = {
    addStudent,
    getAllStudents,
    getStudentByRollNumber,
    updateStudent,
    deleteStudent
};
 