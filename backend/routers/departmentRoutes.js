const express = require('express');
const router = express.Router();
const Department = require('../models/Department');

// CREATE
router.post('/', async (req, res) => {
    const dep = await Department.create(req.body);
    res.status(201).json(dep);
});

// READ ALL
router.get('/', async (req, res) => {
    const deps = await Department.find();
    res.json(deps);
});

// DELETE
router.delete('/:id', async (req, res) => {
    await Department.findByIdAndDelete(req.params.id);
    res.json({ message: 'Département supprimé ✅' });
});

module.exports = router;