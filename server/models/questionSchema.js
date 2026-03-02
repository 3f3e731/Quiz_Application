const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
    id: Number,
    questions: String,   // changed
    options: [String],
    answers: Number      // changed
});

const Questions = mongoose.model("Question", questionSchema);

module.exports = Questions;