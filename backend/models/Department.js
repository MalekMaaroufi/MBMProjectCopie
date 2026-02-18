const mongoose = require('mongoose');

const departmentSchema = new mongoose.Schema({
    nomDep: { type: String, required: true },
    budget: { type: Number, required: true },
    dateCreation: { type: Date, default: Date.now },
    description: String
});

module.exports = mongoose.model('Department', departmentSchema);