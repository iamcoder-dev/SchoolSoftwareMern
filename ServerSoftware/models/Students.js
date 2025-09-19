const mongoose = require('mongoose');

const subjectSchema = new mongoose.Schema({
  sn: Number,
  name: String,
  theoryGrade: String,
  practicalGrade: String,
  finalGrade: String,
  gradePoint: Number
});

const studentSchema = new mongoose.Schema({
  schoolInfo: {
    name: String,
    address: String,
    tel: String,
    email: String
  },
  examInfo: {
    examName: String,
    year: String
  },
  studentInfo: {
    name: String,
    batch: String,
    class: String,
    rollNo: String,
    section: String
  },
  subjects: [subjectSchema],
  additionalInfo: {
    extraActivities: String,
    totalGPA: String,
    remarks: String,
    attendance: String,
    issueDate: String
  }
}, { timestamps: true });

module.exports = mongoose.model('Student', studentSchema);