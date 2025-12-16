const jwt = require("jsonwebtoken");
// const { createForgetToken } = require("../utils/forgetToken");
const forgetService = require("../services/forgetPasswordService");

const createForgetToken = (email, otp) => {
  return jwt.sign(
    { email, otp },
    process.env.SECRET,
    { expiresIn: "5m" }
  );
};


// 1️⃣ Generate OTP + Token
const generateForgetPasswordOtp = async (req, res) => {
  try {
    const { email } = req.body;

    const otp = Math.floor(1000 + Math.random() * 9000).toString();
    const token = createForgetToken(email, otp);

    await forgetService.storeForgetOtpAndToken(email, otp, token);

    // TODO: Send OTP via email

    res.status(200).json({
      message: "OTP sent successfully",
      token
    });

  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};


// 2️⃣ Verify OTP (Token expiry is used)
const verifyForgetOtp = async (req, res) => {
  try {
    const { otp} = req.body;

    await forgetService.verifyOtpService(req.user.email, otp);

    res.status(200).json({
      message: "OTP verified successfully",
      email: req.user.email
    });

  } catch (err) {
    if (err.name === "TokenExpiredError") {
      return res.status(401).json({ message: "OTP expired" });
    }
    res.status(401).json({ message: err.message || "Invalid token" });
  }
};

const resetPassword = async (req, res) => {
  try {
    const { password } = req.body;
    const token=req.user;

   

    await forgetService.resetPassword(
      token.email,
      password
    );

    return res.status(200).json({
      message: "Password reset successfully"
    });

  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
};

module.exports = {generateForgetPasswordOtp,verifyForgetOtp,resetPassword};
