const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes nécessaires ✅
const userRoutes = require('./routers/userRoutes');
const evaluationRoutes = require('./routers/evaluationRoutes');
const departmentRoutes = require('./routers/departmentRoutes'); // utile si User → department
const compteRoutes = require('./routers/compteRoutes');

app.use('/api/user', userRoutes);
app.use('/api/evaluation', evaluationRoutes);
app.use('/api/departement', departmentRoutes);
app.use('/api/comptes', compteRoutes);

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