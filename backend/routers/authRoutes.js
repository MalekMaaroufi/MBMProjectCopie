const express = require('express');
const router = express.Router();
const User = require('../models/User');


// ================= REGISTER =================
router.post('/register', async (req, res) => {
    try {
        const { nom, prenom, email, password } = req.body;

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({ message: 'Email déjà utilisé ❌' });
        }

        const user = new User({
            nom,
            prenom,
            email,
            password,
            role: 'EMPLOYEE' // rôle par défaut
        });

        await user.save();

        res.json({ message: 'Inscription réussie ✅' });

    } catch (err) {
        console.log(err);
        res.status(500).json({ message: 'Erreur serveur ❌' });
    }
});


// ================= LOGIN =================
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email, password });

        if (!user) {
            return res.status(401).json({ message: 'Identifiants invalides ❌' });
        }

        res.json({
            message: 'Login OK ✅',
            user
        });

    } catch (err) {
        console.log(err);
        res.status(500).json({ message: 'Erreur serveur ❌' });
    }
});

module.exports = router;