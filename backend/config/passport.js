const GoogleStrategy = require("passport-google-oauth20").Strategy;
const passport = require("passport");
const User = require("../models/Users");

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: "/auth/google/callback",
      passReqToCallback: true
    },
    async (req, accessToken, refreshToken, profile, done) => {
  try {
    const email = profile.emails[0].value;
    let user = await User.findOne({ email });

    if (user) return done(null, user); // existing user

    // decode role from state
    let role;
    try {
      const state = JSON.parse(req.query.state || "{}");
      role = state.role;
    } catch {
      return done(new Error("Role is required for signup"), null);
    }

    if (!["jobseeker", "jobprovider"].includes(role)) {
      return done(new Error("Role is required for signup"), null);
    }

    // create new user
    user = new User({
      name: profile.displayName,
      email: email,
      photo: profile.photos[0].value,
      googleId: profile.id,
      role: role
    });

    await user.save();
    return done(null, user);

  } catch (err) {
    return done(err, null);
  }
}
  )
);
module.exports = passport;
