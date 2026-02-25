import Student from "../models/Student.js";

// Create a new student
export const createStudent = async (req, res) => {
  try {
    const { name, email, course, age } = req.body;
    const student = await Student.create({
      name,
      email,
      course,
      age,
    });
    res
      .status(201)
      .json({ message: "Student Created Successfully", Student: student });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

//Get all Students
export const getAllStudents = async (req, res) => {
  try {
    const students = await Student.find();
    res.status(200).json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//Get Student By ID
export const getStudentById = async (req, res) => {
  console.log("ID recieved:", req.params.id);
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }
    res.status(200).json(student);
  } catch (error) {
    res.status(400).json({ message: "Invalid ID format" });
  }
};

//Update Student
export const updateStudent = async (req, res) => {
  try {
    const students = await Student.findByIdAndUpdate(req.params.id, req.body, {
      returnDocument: "after",
    });
    if (!students) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.json({ message: "Student Updated Successfully", Student: students });
    res.staus(200).json(students);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

//Delete Student
export const deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }
    res.json({ message: "Student deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: "Invalid ID Format" });
  }
};
