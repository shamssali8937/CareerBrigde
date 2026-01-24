const express = require("express");
const connectDB = require("./db/connect");
const userRoutes = require("./routes/userRoutes");
const authRoutes=require("./routes/authroutes/authRoutes");
const path=require("path");
const dotenv = require("dotenv");
const cors=require("cors");
const passport=require("./config/passport");
const googleAuth=require("./routes/authroutes/googleAuth");

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

app.use(passport.initialize());
app.use(express.json());
app.use(cors());
// Connect MongoDB
connectDB();

// Routes
app.use("/uploads",express.static(path.join(__dirname,"uploads")));
app.use("/api/users", userRoutes);
app.use("/api/auth", authRoutes);
app.use("/auth",googleAuth);

app.get("/", (req, res) => {
  res.send("Hello from Express + Mongoose + pnpm 🚀");
});

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
