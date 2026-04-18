const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');

const Student = require('./models/Student');

const app = express();
app.use(bodyParser.json());

// MongoDB Connection
const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/placementDB';

mongoose.connect(mongoURI)
.then(() => {
    console.log("MongoDB Connected");
    app.listen(3000, () => {
        console.log("Server running on port 3000");
    });
})
.catch(err => {
    console.error("MongoDB Connection Error:", err);
    process.exit(1);
});


// 👉 Add Student
app.post('/students', async (req, res) => {
    try {
        const student = new Student(req.body);
        await student.save();
        res.status(201).json({ message: "Student added successfully", student });
    } catch (err) {
        res.status(400).json({ error: err.message || "Failed to add student" });
    }
});

// 👉 Get All Students
app.get('/students', async (req, res) => {
    try {
        const students = await Student.find();
        res.status(200).json(students);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch students" });
    }
});

// 👉 Get Placed Students
app.get('/placed', async (req, res) => {
    try {
        const students = await Student.find({ placed: true });
        res.status(200).json(students);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch placed students" });
    }
});

// 👉 Update Placement Status
app.put('/students/:id', async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!student) {
            return res.status(404).json({ error: "Student not found" });
        }
        res.status(200).json({ message: "Student updated successfully", student });
    } catch (err) {
        res.status(400).json({ error: err.message || "Failed to update student" });
    }
});

// 👉 Delete Student
app.delete('/students/:id', async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);
        if (!student) {
            return res.status(404).json({ error: "Student not found" });
        }
        res.status(200).json({ message: "Student deleted successfully" });
    } catch (err) {
        res.status(500).json({ error: "Failed to delete student" });
    }
});