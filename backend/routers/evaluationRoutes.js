const express = require('express');
const router = express.Router();
const Evaluation = require('../models/Evaluation');

// CREATE
router.post('/', async (req, res) => {
    const eval = await Evaluation.create(req.body);
    res.status(201).json(eval);
});

// READ ALL
router.get('/', async (req, res) => {
    const evals = await Evaluation.find()
        .populate('employee')
        .populate('manager');

    res.json(evals);
});

module.exports = router;