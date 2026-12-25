const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

const studentSchema = new mongoose.Schema({
    name: { type: String, required: true },
    age: { type: Number, required: true },
    course: { type: String, required: true },
    branch: { type: String, required: true }
});

const Student = mongoose.model('Student', studentSchema);

// CREATE
app.post('/students', async (req, res) => {
    try {
        const student = new Student(req.body);
        await student.save();
        res.status(201).json(student);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// READ
app.get('/students', async (req, res) => {
    try {
        const students = await Student.find();
        res.status(200).json(students);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// UPDATE
app.put('/students/:id', async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id))
            return res.status(404).send("Student not found");

        const student = await Student.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
            { new: true, runValidators: true }
        );

        if (!student)
            return res.status(404).send("Student not found");

        res.status(200).json(student);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// DELETE
app.delete('/students/:id', async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id))
            return res.status(404).send("Student not found");

        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student)
            return res.status(404).send("Student not found");

        res.status(200).send("Student deleted successfully");
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// MongoDB Connection
mongoose.connect('mongodb://127.0.0.1:27017/studentDB')
.then(() => {
    console.log("MongoDB Connected Successfully");
    app.listen(3000, () => {
        console.log("Server running on port 3000");
    });
})
.catch(err => console.log("Database Error:", err));