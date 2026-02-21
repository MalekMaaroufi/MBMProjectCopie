const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// ✅ IMPORTER LES ROUTES AVANT UTILISATION
const userRoutes = require('./routers/userRoutes');
const evaluationRoutes = require('./routers/evaluationRoutes');
const departmentRoutes = require('./routers/departmentRoutes');
const compteRoutes = require('./routers/compteRoutes');
const authRoutes = require('./routers/authRoutes');   // ✅ IMPORTANT

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/user', userRoutes);
app.use('/api/evaluation', evaluationRoutes);
app.use('/api/departement', departmentRoutes);
app.use('/api/comptes', compteRoutes);
app.use('/api/auth', authRoutes);   // ✅ MAINTENANT OK

// Test route
app.get('/', (req, res) => {
    res.send('API RH fonctionne ✅');
});

// MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB connecté ✅'))
    .catch(err => console.log(err));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Serveur démarré sur port ${PORT} 🚀`);
});