const express = require("express");
const passport = require("passport");
const jwt = require("jsonwebtoken");
const router = express.Router();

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

router.get("/google/signup", (req, res, next) => {
  const role = req.query.role; // get role from frontend
  if (!role) return res.status(400).send("Role is required");

  // encode role in state
  const state = JSON.stringify({ action: "signup", role });

  passport.authenticate("google", {
    scope: ["profile", "email"],
    state: state
  })(req, res, next);
});

// SIGNIN
router.get("/google/login",
  passport.authenticate("google", {
    scope: ["profile", "email"],
    state: "login"
  })
);

// CALLBACK (common)
router.get(
  "/google/callback",
  passport.authenticate("google", { session: false }),
  (req, res) => {
    // role ALWAYS comes from DB
    // never from frontend on signin
    const user = req.user;

    const accessToken = createAccessToken(user);
    const refreshToken = createRefreshToken(user);

    res.redirect(
      `http://localhost:5173/google-success?token=${accessToken}`
    );
  }
);

module.exports = router;
