const Admin = require('../models/adminModel');

const checkRole = (roles) => {
  return async (req, res, next) => {
    try {
      const admin = await Admin.findOne({ userId: req.userId });  // Assurez-vous que req.userId est défini
      if (!admin) {
        return res.status(403).json({ message: "Access denied, user not an admin/moderator" });
      }

      if (!roles.includes(admin.role)) {
        return res.status(403).json({ message: "Access denied, insufficient role" });
      }

      next(); // If role is valid, continue to the next middleware or route handler
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  };
};

module.exports = checkRole;
