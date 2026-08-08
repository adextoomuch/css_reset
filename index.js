const express = require("express");
const app = express();
const PORT = 3001;

// Middleware
app.use(express.json());

const studentrecord = [];

// Helper function to validate email format
const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// CREATE Route with Validation
app.post("/createprofile", (req, res) => {
  const { title, name, gender, address, tel, age, email, state_of_origin } = req.body;

  // 1. Check for required fields
  if (!title || !name || !gender || !address || !tel || !age || !email || !state_of_origin) {
    return res.status(400).json({ 
      error: "Validation Failed", 
      message: "All fields are required (title, name, gender, address, tel, age, email, state_of_origin)." 
    });
  }

  // 2. Validate Age
  if (typeof age !== 'number' || age <= 0) {
    return res.status(400).json({ 
      error: "Validation Failed", 
      message: "Age must be a positive number." 
    });
  }

  // 3. Validate Email format
  if (!isValidEmail(email)) {
    return res.status(400).json({ 
      error: "Validation Failed", 
      message: "Please provide a valid email address." 
    });
  }

  const newstudent = {
    id: Math.floor(Math.random() * 500) + 1,
    title,
    name,
    gender,
    address,
    tel,
    age,
    email,
    state_of_origin,
    completed: false,
  };

  studentrecord.push(newstudent);
  res.status(201).json(newstudent);
});

// GET all students
app.get("/getallstudents", (req, res) => {
  res.json(studentrecord);
});

// GET by ID
app.get("/getstudent/:id", (req, res) => {
  const studentId = parseInt(req.params.id);
  const student = studentrecord.find((s) => s.id === studentId);

  if (!student) {
    return res.status(404).json({ message: "Student record not found" });
  }

  res.json(student);
});

// UPDATE Route with Validation
app.put("/updatestudent/:id", (req, res) => {
  const studentId = parseInt(req.params.id);
  const studentIndex = studentrecord.findIndex((s) => s.id === studentId);

  if (studentIndex === -1) {
    return res.status(404).json({ message: "Student record not found" });
  }

  const { title, name, gender, address, tel, age, email, state_of_origin, completed } = req.body;

  // 1. Validate Age if it is being updated
  if (age !== undefined && (typeof age !== 'number' || age <= 0)) {
    return res.status(400).json({ 
      error: "Validation Failed", 
      message: "Age must be a positive number." 
    });
  }

  // 2. Validate Email if it is being updated
  if (email !== undefined && !isValidEmail(email)) {
    return res.status(400).json({ 
      error: "Validation Failed", 
      message: "Please provide a valid email address." 
    });
  }

  studentrecord[studentIndex] = {
    ...studentrecord[studentIndex],
    title: title !== undefined ? title : studentrecord[studentIndex].title,
    name: name !== undefined ? name : studentrecord[studentIndex].name,
    gender: gender !== undefined ? gender : studentrecord[studentIndex].gender,
    address: address !== undefined ? address : studentrecord[studentIndex].address,
    tel: tel !== undefined ? tel : studentrecord[studentIndex].tel,
    age: age !== undefined ? age : studentrecord[studentIndex].age,
    email: email !== undefined ? email : studentrecord[studentIndex].email,
    state_of_origin: state_of_origin !== undefined ? state_of_origin : studentrecord[studentIndex].state_of_origin,
    completed: completed !== undefined ? completed : studentrecord[studentIndex].completed,
  };

  res.json({ message: "Record updated successfully", student: studentrecord[studentIndex] });
});

// DELETE Route
app.delete("/deletestudent/:id", (req, res) => {
  const studentId = parseInt(req.params.id);
  const studentIndex = studentrecord.findIndex((s) => s.id === studentId);

  if (studentIndex === -1) {
    return res.status(404).json({ message: "Student record not found" });
  }

  const deletedStudent = studentrecord.splice(studentIndex, 1);
  res.json({ message: "Student record deleted successfully", student: deletedStudent });
});

app.listen(PORT, () => {
  console.log(`Service is Running on http://localhost:${PORT}`);
});