const Course = require('../models/courseModel');

const createCourse = async (req, res) => {
  const { title, description, price, duration, category, instructorName, courseImage } = req.body;

  try {
    const course = await Course.create({
      title,
      description,
      price,
      duration,
      category,
      instructorName,
      courseImage,
      createdBy: req.user._id
    });

    res.status(201).json(course);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getCourses = async (req, res) => {
  try {
    const courses = await Course.find({});
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (course) {
      res.json(course);
    } else {
      res.status(404).json({ message: 'Course not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);

    if (course) {
      if (course.createdBy.toString() !== req.user._id.toString()) {
        return res.status(401).json({ message: 'Not authorized to update this course' });
      }

      course.title = req.body.title || course.title;
      course.description = req.body.description || course.description;
      course.price = req.body.price || course.price;
      course.duration = req.body.duration || course.duration;
      course.category = req.body.category || course.category;
      course.instructorName = req.body.instructorName || course.instructorName;
      course.courseImage = req.body.courseImage || course.courseImage;

      const updatedCourse = await course.save();
      res.json(updatedCourse);
    } else {
      res.status(404).json({ message: 'Course not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);

    if (course) {
      if (course.createdBy.toString() !== req.user._id.toString()) {
        return res.status(401).json({ message: 'Not authorized to delete this course' });
      }

      await course.deleteOne();
      res.json({ message: 'Course deleted successfully' });
    } else {
      res.status(404).json({ message: 'Course not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createCourse,
  getCourses,
  getCourseById,
  updateCourse,
  deleteCourse
};