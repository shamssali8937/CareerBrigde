const bcrypt = require("bcryptjs")
const User = require("../models/Users");


const storeForgetOtpAndToken = async (email, otp, token) => {
  const user = await User.findOne({ email });

  if (!user) {
    throw new Error("User not found");
  }

  user.Otp = otp;
  user.forgetToken = token;

  await user.save();
  return true;
};

const verifyOtpService = async (email, otp) => {
  const user = await User.findOne({ email });

  if (!user) {
    throw new Error("User not found");
  }

  if (user.Otp !== otp) {
    throw new Error("Invalid OTP");
  }

  return true;
};

const resetPassword = async (email, newPassword) => {
  const user = await User.findOne({ email });

  if (!user) {
    throw new Error("User not found");
  }

  user.password=newPassword;
  user.Otp = "";
  user.forgetToken = "";

  await user.save();
  return true;
};

module.exports = {storeForgetOtpAndToken, verifyOtpService, resetPassword};
