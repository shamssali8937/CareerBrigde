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

        if (user) {
            return done(null, user);
        }
        let state = {};
        try {
            state = JSON.parse(req.query.state); 
        } catch (e) {
            console.error("State parse error", e);
            return done(new Error("Invalid state parameter"), null);
        }

        // 2. IF LOGGING IN: Fail if user doesn't exist
        if (state.type === "login") {
            // This 'false' tells Passport to trigger the failureRedirect in your route
            return done(null, false, { message: "User not found" });
        }

        // 3. IF SIGNING UP: Create the user
        if (state.type === "signup") {
            const role = state.role;

            if (!["jobseeker", "jobprovider"].includes(role)) {
                return done(new Error("Valid role is required for signup"), null);
            }

            user = new User({
                name: profile.displayName,
                email: email,
                photo: profile.photos[0].value,
                googleId: profile.id,
                role: role
            });

            await user.save();
            return done(null, user);
        }

        // Fallback
        return done(new Error("Invalid action"), null);

      } catch (err) {
        return done(err, null);
      }
    }
  )
);

module.exports = passport;