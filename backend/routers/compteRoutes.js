const express = require('express');
const router = express.Router();
const Compte = require('../models/Compte');

// CREATE
router.post('/', async (req, res) => {
    try {
        const compte = await Compte.create(req.body);
        res.status(201).json(compte);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// READ ALL
router.get('/', async (req, res) => {
    const comptes = await Compte.find().populate('user');
    res.json(comptes);
});

// DELETE
router.delete('/:id', async (req, res) => {
    await Compte.findByIdAndDelete(req.params.id);
    res.json({ message: 'Compte supprimé ✅' });
});

module.exports = router;