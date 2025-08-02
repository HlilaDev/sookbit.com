const bcrypt = require('bcrypt');
const jwt = require("jsonwebtoken");
const User = require("../models/userModel");
const sendVerificationEmail = require("../config/mailer"); // Import the mailer function


// Configuration des cookies sécurisés
const cookieConfig = {
  httpOnly: true,
  secure: false,  // Set to false in localhost (only true in production with HTTPS)
  sameSite: 'Strict',
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 jours
  path: '/'
};

// Middleware de vérification d'authentification
exports.verifyToken = async (req, res, next) => {
  try {
    // First try to get token from Authorization header
    let token = req.headers.authorization;
    if (token && token.startsWith('Bearer ')) {
      token = token.slice(7); // Remove 'Bearer ' prefix
    } else {
      // Fallback to cookie if no Authorization header
      token = req.cookies.auth_token;
    }
    
    if (!token) {
      return res.status(401).json({ message: "Non autorisé" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.userId;
    next();
  } catch (error) {
    console.error("Erreur de vérification du token:", error);
    res.status(401).json({ message: "Session invalide" });
  }
};

exports.registerUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Validation des entrées
    if (!username || !email || !password) {
      return res.status(400).json({ message: "Tous les champs sont requis" });
    }

    // Vérification de l'email existant
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email déjà utilisé" });
    }

    // Hachage du mot de passe
    const hashedPassword = await bcrypt.hash(password, 10);

    // Création du nouvel utilisateur
    const newUser = new User({
      username,
      email,
      password: hashedPassword,
      isVerified: false,  // User is not verified initially
    });

    await newUser.save();

    // Générer un token de vérification de l'email
    const verificationToken = jwt.sign({ email: newUser.email }, process.env.JWT_SECRET, { expiresIn: '1h' });

    // Envoyer le lien de vérification par email
    sendVerificationEmail(newUser.email, verificationToken);

    res.status(201).json({
      message: "Inscription réussie! Un email de vérification a été envoyé.",
      user: { id: newUser._id, username: newUser.username, email: newUser.email }
    });

  } catch (error) {
    console.error("Erreur d'inscription:", error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

exports.loginUser = async (req, res) => {
  try {
    const { email, password, rememberMe } = req.body;

    // Validation des entrées
    if (!email || !password) {
      return res.status(400).json({ message: "Email et mot de passe requis" });
    }

    // Recherche de l'utilisateur
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Identifiants invalides" });
    }

    // Vérification du mot de passe
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Identifiants invalides" });
    }

    // Création du token
    const token = jwt.sign(
      { userId: user._id }, 
      process.env.JWT_SECRET, 
      { expiresIn: rememberMe ? "7d" : "1h" }
    );

    // Send token in response body instead of HTTP-only cookie
    res.status(200).json({ 
      message: "Connexion réussie",
      token: token,  // <-- Add this line
      user: {
        id: user._id,
        username: user.username,
        email: user.email
      }
    });

  } catch (error) {
    console.error("Erreur de connexion:", error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};


exports.logoutUser = (req, res) => {
  // Suppression du cookie d'authentification
  res.clearCookie('auth_token', cookieConfig)
     .status(200)
     .json({ message: "Déconnexion réussie" });
};

