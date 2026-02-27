const Utilisateur = require('../models/Utilisateur');
const Joi = require('joi');

// Schéma de validation pour la création d'un utilisateur
const schemaCreation = Joi.object({
  nom: Joi.string().min(3).required(),
  email: Joi.string().email().required(),
  motDePasse: Joi.string().min(6).required(),
  role: Joi.string().valid('ADMIN', 'MANAGER', 'AGENT').required()
});

// Schéma de validation pour la mise à jour d'un utilisateur
const schemaMiseAJour = Joi.object({
  nom: Joi.string().min(3),
  email: Joi.string().email(),
  motDePasse: Joi.string().min(6),
  role: Joi.string().valid('ADMIN', 'MANAGER', 'AGENT')
});

// CREATE: Créer un utilisateur
exports.creerUtilisateur = async (req, res) => {
  try {
    const { nom, email, motDePasse, role } = req.body;

    const utilisateurExistant = await Utilisateur.findOne({ email });
    if (utilisateurExistant) {
      return res.status(400).json({ message: "Cet email est déjà utilisé." });
    }

    const nouvelUtilisateur = new Utilisateur({ nom, email, motDePasse, role });
    await nouvelUtilisateur.save();

    res.status(201).json({ 
      message: "Utilisateur créé avec succès", 
      utilisateur: { id: nouvelUtilisateur._id, nom, email, role: nouvelUtilisateur.role } 
    });
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur", erreur: error.message });
  }
};

// READ: Afficher tous les utilisateurs
exports.afficherTousLesUtilisateurs = async (req, res) => {
  try {
    const utilisateurs = await Utilisateur.find().select('-motDePasse'); // Exclure les mots de passe
    res.status(200).json(utilisateurs);
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur", erreur: error.message });
  }
};

// READ: Afficher un utilisateur par ID
exports.afficherUtilisateurParId = async (req, res) => {
  try {
    const utilisateur = await Utilisateur.findById(req.params.id).select('-motDePasse');
    if (!utilisateur) {
      return res.status(404).json({ message: "Utilisateur non trouvé." });
    }
    res.status(200).json(utilisateur);
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur", erreur: error.message });
  }
};

// UPDATE: Mettre à jour un utilisateur
exports.mettreAJourUtilisateur = async (req, res) => {
  try {
    const { id } = req.params;
    const misesAJour = req.body;

    const utilisateur = await Utilisateur.findByIdAndUpdate(id, misesAJour, { new: true, runValidators: true }).select('-motDePasse');
    if (!utilisateur) {
      return res.status(404).json({ message: "Utilisateur non trouvé." });
    }

    res.status(200).json({ message: "Utilisateur mis à jour avec succès", utilisateur });
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur", erreur: error.message });
  }
};

// DELETE: Supprimer un utilisateur
exports.supprimerUtilisateur = async (req, res) => {
  try {
    const { id } = req.params;

    const utilisateur = await Utilisateur.findByIdAndDelete(id);
    if (!utilisateur) {
      return res.status(404).json({ message: "Utilisateur non trouvé." });
    }

    res.status(200).json({ message: "Utilisateur supprimé avec succès" });
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur", erreur: error.message });
  }
};

exports.schemaCreation = schemaCreation;
exports.schemaMiseAJour = schemaMiseAJour;