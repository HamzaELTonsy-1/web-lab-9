const mongoose = require("mongoose");

// Schema: describes the fields every course document should contain.
const courseSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, "Course title is required"],
            trim: true
        },
        description: {
            type: String,
            required: [true, "Course description is required"],
            trim: true
        },
        instructor: {
            type: String,
            required: [true, "Instructor name is required"],
            trim: true
        },
        price: {
            type: Number,
            required: [true, "Course price is required"],
            min: [0, "Price cannot be negative"]
        },
        category: {
            type: String,
            required: [true, "Course category is required"],
            trim: true
        },
        enrolledStudents: {
            type: Number,
            default: 0,
            min: [0, "Enrolled students cannot be negative"]
        }
    },
    {
        timestamps: true
    }
);

// A model is created from the schema and represents the MongoDB collection.
module.exports = mongoose.model("Course", courseSchema);
