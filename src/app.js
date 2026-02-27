require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const utilisateurRoutes = require('./routes/utilisateurRoutes');

const app = express();

// Connexion à MongoDB
connectDB();

// Middlewares
app.use(express.json());

// Routes de l'API
app.use('/api/auth', authRoutes);
app.use('/api/utilisateurs', utilisateurRoutes);

app.get('/', (req, res) => {
  res.send('Bienvenue sur l\'API Recouvra+ !');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Serveur en cours d'exécution sur le port ${PORT}`);
});