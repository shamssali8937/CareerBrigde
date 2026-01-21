const express = require("express");
const passport = require("passport");
const jwt = require("jsonwebtoken");
const router = express.Router();

// Helper functions (Keep your existing ones)
const createAccessToken = (user) => {
  return jwt.sign(
    { id: user.userId, email: user.email, role: user.role },
    process.env.SECRET,
    { expiresIn: "7h" }
  );
};

const createRefreshToken = (user) => {
  return jwt.sign(
    { id: user.userId, email: user.email, role: user.role },
    process.env.REFRESH_SECRET,
    { expiresIn: "7d" }
  );
};

// 1. SIGNUP ROUTE
router.get("/google/signup", (req, res, next) => {
  const role = req.query.role;
  if (!role) return res.status(400).send("Role is required");

  // Encode 'type' as signup
  const state = JSON.stringify({ type: "signup", role });

  passport.authenticate("google", {
    scope: ["profile", "email"],
    state: state
  })(req, res, next);
});

// 2. LOGIN ROUTE
router.get("/google/login", (req, res, next) => {
  // Encode 'type' as login
  const state = JSON.stringify({ type: "login" });

  passport.authenticate("google", {
    scope: ["profile", "email"],
    state: state
  })(req, res, next);
});

// 3. CALLBACK ROUTE
router.get(
  "/google/callback",
  passport.authenticate("google", {
    session: false,
    // If user not found during login, this triggers:
    failureRedirect: "http://localhost:5173/signin?error=UserNotFound", 
  }),
  (req, res) => {
    // This only runs if authentication was SUCCESSFUL
    const user = req.user;
    const accessToken = createAccessToken(user);
    const refreshToken = createRefreshToken(user);

    // Redirect to success page
    res.redirect(
      `http://localhost:5173/google-success?token=${accessToken}`
    );
  }
);

module.exports = router;