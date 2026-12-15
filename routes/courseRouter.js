const express = require("express");
const mongoose = require("mongoose");
const Course = require("../models/Course");

const router = express.Router();

// Check the MongoDB document ID before querying the database.
function isValidCourseId(id) {
    return mongoose.isValidObjectId(id);
}

// CREATE: POST /api/courses
// Add a new course document to MongoDB.
router.post("/", async (req, res, next) => {
    try {
        const newCourse = await Course.create(req.body || {});
        return res.status(201).json(newCourse);
    } catch (error) {
        return next(error);
    }
});

// READ: GET /api/courses
// Get all course documents.
router.get("/", async (req, res, next) => {
    try {
        const courses = await Course.find().sort({ createdAt: -1 });
        return res.status(200).json(courses);
    } catch (error) {
        return next(error);
    }
});

// READ: GET /api/courses/:id
// Get one course by its MongoDB ID.
router.get("/:id", async (req, res, next) => {
    try {
        if (!isValidCourseId(req.params.id)) {
            return res.status(400).json({ message: "Invalid course ID" });
        }

        const course = await Course.findById(req.params.id);

        if (!course) {
            return res.status(404).json({ message: "Course not found" });
        }

        return res.status(200).json(course);
    } catch (error) {
        return next(error);
    }
});

// UPDATE: PUT /api/courses/:id
// updateOne() updates the matching document but does not return it,
// so we fetch the course again to include the updated document in the response.
router.put("/:id", async (req, res, next) => {
    try {
        if (!isValidCourseId(req.params.id)) {
            return res.status(400).json({ message: "Invalid course ID" });
        }

        // Only allow the fields defined by the Lab 9 Course schema to be updated.
        const allowedFields = [
            "title",
            "description",
            "instructor",
            "price",
            "category",
            "enrolledStudents"
        ];
        const updates = {};

        const body = req.body || {};

        for (const field of allowedFields) {
            if (body[field] !== undefined) {
                updates[field] = body[field];
            }
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                message: "Provide at least one valid course field to update"
            });
        }

        const result = await Course.updateOne(
            { _id: req.params.id },
            { $set: updates },
            { runValidators: true }
        );

        if (result.matchedCount === 0) {
            return res.status(404).json({ message: "Course not found" });
        }

        const updatedCourse = await Course.findById(req.params.id);
        return res.status(200).json({
            message: "Course updated successfully",
            course: updatedCourse
        });
    } catch (error) {
        return next(error);
    }
});

// DELETE: DELETE /api/courses/:id
// Delete one course document from MongoDB.
router.delete("/:id", async (req, res, next) => {
    try {
        if (!isValidCourseId(req.params.id)) {
            return res.status(400).json({ message: "Invalid course ID" });
        }

        const result = await Course.deleteOne({ _id: req.params.id });

        if (result.deletedCount === 0) {
            return res.status(404).json({ message: "Course not found" });
        }

        return res.status(200).json({ message: "Course deleted successfully" });
    } catch (error) {
        return next(error);
    }
});

module.exports = router;
