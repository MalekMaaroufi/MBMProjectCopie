const mongoose = require('mongoose');

const evaluationSchema = new mongoose.Schema({
    employee: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    manager: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    note: Number,
    feedback: String,
    date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Evaluation', evaluationSchema);