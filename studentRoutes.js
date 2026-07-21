const express = require("express");
const router = express.Router();

const {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
} = require("../controllers/studentController");

const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

// User + Admin
router.get("/", authMiddleware, getAllStudents);
router.get("/:id", authMiddleware, getStudentById);

// Admin Only
router.post("/", authMiddleware, authorizeRoles("Admin"), createStudent);
router.put("/:id", authMiddleware, authorizeRoles("Admin"), updateStudent);
router.delete("/:id", authMiddleware, authorizeRoles("Admin"), deleteStudent);

module.exports = router;