const Student = require('../models/student');

//add student

const addStudent = async (req,res)=>{
    try{
        const { name, rollNumber, course, semester }= req.body;
        const student = new Student ({
            name, 
            rollNumber,course,semester
        });

        await student.save();

        res.status(201).json({
            message: 'Student added successfully',
            student
        });


    }
    catch(err){
        res.status(500).json({
            message: err.message
        });
    }
} ;

module.exports = {
    addStudent
};