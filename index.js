
import express from "express";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors({
    origin: [
        "http://localhost:5500",
        "http://127.0.0.1:5500"
    ]
}));

app.use(express.json());

// Store contact messages temporarily
const contactMessages = [];

// Contact form API
app.post("/api/v1/contact", (req, res) => {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
        return res.status(400).json({
            success: false,
            message: "All fields are required"
        });
    }

    contactMessages.push({
        id: Date.now(),
        name,
        email,
        message
    });

    return res.status(201).json({
        success: true,
        message: "Contact message received successfully"
    });
});

// Student data
const students = [
    {
        id: 1,
        studentName: "Ashutosh Singh",
        batch: "Backend Development",
        course: "B.Tech"
    }
];

// Home route
app.get("/", (req, res) => {
    res.send("Hello Everyone!");
});

// Get students
app.get("/api/v1/students", (req, res) => {
    return res.status(200).json({
        success: true,
        message: "Students data fetched successfully",
        students
    });
});

// Create student
app.post("/api/v1/student", (req, res) => {
    const { studentName, batch, course } = req.body;

    if (!studentName || !batch || !course) {
        return res.status(400).json({
            success: false,
            message: "All fields required"
        });
    }

    const newStudent = {
        id: students.length + 1,
        studentName,
        batch,
        course
    };

    students.push(newStudent);

    return res.status(201).json({
        success: true,
        message: "Student created successfully",
        students
    });
});

// Delete student
app.delete("/api/v1/:id", (req, res) => {
    const { id } = req.params;

    const studentId = students.findIndex(
        student => student.id == id
    );

    if (studentId === -1) {
        return res.status(404).json({
            success: false,
            message: "User not found"
        });
    }

    students.splice(studentId, 1);

    return res.status(200).json({
        success: true,
        message: "Student deleted successfully.",
        students
    });
});

// Start server
app.listen(port, () => {
    console.log(`Server is running at ${port}`);
});
