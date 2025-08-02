exports.verifyEmail = async (req, res) => {
  const { token } = req.query;

  if (!token) {
    return res.status(400).json({ message: "Token manquant" });
  }

  try {
    // Vérifier le token JWT
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const { email } = decoded;

    // Trouver l'utilisateur par email
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "Utilisateur non trouvé" });
    }

    // Activer l'utilisateur
    user.isVerified = true;
    await user.save();

    res.status(200).json({ message: "Email vérifié avec succès! Vous pouvez maintenant vous connecter." });
  } catch (error) {
    console.error("Erreur de vérification du token:", error);
    res.status(400).json({ message: "Token invalide ou expiré" });
  }
};
