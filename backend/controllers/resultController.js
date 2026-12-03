
const Result = require('../models/result');
const Student = require('../models/student');

// Add Result
const addResult = async (req, res) => {
    try {
        const { rollNumber, subjectMarks } = req.body;

        // Validate input
        if (!rollNumber || !Array.isArray(subjectMarks)) {
            return res.status(400).json({
                message: 'Roll number and subject marks are required'
            });
        }

        if (
            subjectMarks.length !== 5 ||
            !subjectMarks.every(mark =>
                typeof mark === 'number' &&
                Number.isFinite(mark) &&
                mark >= 0 &&
                mark <= 100
            )
        ) {
            return res.status(400).json({
                message: 'Exactly 5 subject marks between 0 and 100 are required'
            });
        }

        // Check if student exists
        const student = await Student.findOne({ rollNumber });

        if (!student) {
            return res.status(404).json({
                message: 'Student not found. Please add student first.'
            });
        }

        // Check if result already exists
        const existingResult = await Result.findOne({ rollNumber });

        if (existingResult) {
            return res.status(400).json({
                message: 'Result already exists for this student'
            });
        }

        // Calculate Total Marks
        const totalMarks = subjectMarks.reduce((sum, mark) => sum + mark, 0);

        // Calculate Percentage
        const percentage = Number(((totalMarks / 500) * 100).toFixed(2));

        // Calculate Grade
        let grade;

        if (percentage >= 90) {
            grade = 'A+';
        } else if (percentage >= 80) {
            grade = 'A';
        } else if (percentage >= 70) {
            grade = 'B';
        } else if (percentage >= 60) {
            grade = 'C';
        } else if (percentage >= 50) {
            grade = 'D';
        } else {
            grade = 'F';
        }

        // Check Pass or Fail
        const isPass = subjectMarks.every(mark => mark >= 33);
        const status = isPass ? 'Pass' : 'Fail';

        // Create Result
        const result = new Result({
            rollNumber,
            subjectMarks,
            totalMarks,
            percentage,
            grade,
            status
        });

        await result.save();

        res.status(201).json({
            message: 'Result added successfully',
            result
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};

// Get All Results
const getAllResults = async (req, res) => {
    try {
        const results = await Result.find();

        res.status(200).json({
            message: 'All results fetched successfully',
            results
        });
    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};

// Get Result By Roll Number
const getResultByRollNumber = async (req, res) => {
    try {
        const { rollNumber } = req.params;

        const result = await Result.findOne({ rollNumber });

        if (!result) {
            return res.status(404).json({
                message: 'Result not found'
            });
        }

        res.status(200).json({
            message: 'Result fetched successfully',
            result
        });
    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};

// Update Result
const updateResult = async (req, res) => {
    try {
        const { rollNumber } = req.params;
        const { subjectMarks } = req.body;

        // Validate subject marks
        if (!Array.isArray(subjectMarks)) {
            return res.status(400).json({
                message: 'Subject marks are required'
            });
        }

        if (
            subjectMarks.length !== 5 ||
            !subjectMarks.every(mark =>
                typeof mark === 'number' &&
                Number.isFinite(mark) &&
                mark >= 0 &&
                mark <= 100
            )
        ) {
            return res.status(400).json({
                message: 'Exactly 5 subject marks between 0 and 100 are required'
            });
        }

        // Calculate Total Marks
        const totalMarks = subjectMarks.reduce((sum, mark) => sum + mark, 0);

        // Calculate Percentage
        const percentage = Number(((totalMarks / 500) * 100).toFixed(2));

        // Calculate Grade
        let grade;

        if (percentage >= 90) {
            grade = 'A+';
        } else if (percentage >= 80) {
            grade = 'A';
        } else if (percentage >= 70) {
            grade = 'B';
        } else if (percentage >= 60) {
            grade = 'C';
        } else if (percentage >= 50) {
            grade = 'D';
        } else {
            grade = 'F';
        }

        // Check Pass or Fail
        const isPass = subjectMarks.every(mark => mark >= 33);
        const status = isPass ? 'Pass' : 'Fail';

        // Update Result
        const result = await Result.findOneAndUpdate(
            { rollNumber },
            {
                subjectMarks,
                totalMarks,
                percentage,
                grade,
                status
            },
            { returnDocument: 'after', runValidators: true }
        );

        if (!result) {
            return res.status(404).json({
                message: 'Result not found'
            });
        }

        res.status(200).json({
            message: 'Result updated successfully',
            result
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};

// Delete Result
const deleteResult = async (req, res) => {
    try {
        const { rollNumber } = req.params;

        const result = await Result.findOneAndDelete({ rollNumber });

        if (!result) {
            return res.status(404).json({
                message: 'Result not found'
            });
        }

        res.status(200).json({
            message: 'Result deleted successfully',
            result
        });
    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};

// Export Functions
module.exports = {
    addResult,
    getAllResults,
    getResultByRollNumber,
    updateResult,
    deleteResult
};
