const User = require("../models/User");

const bcrypt = require("bcryptjs");

const generateToken = require("../utils/generateToken");

const registerUser = async (req,res) => {

  const { name,email,password } = req.body;

  const hashedPassword = await bcrypt.hash(password,10);

  const user = await User.create({
    name,
    email,
    password:hashedPassword
  });

  res.status(201).json({
    token:generateToken(user._id)
  });
};

const loginUser = async (req,res) => {

  const { email,password } = req.body;

  const user = await User.findOne({ email });

  if(user && await bcrypt.compare(password,user.password)) {

    res.json({
      token:generateToken(user._id)
    });

  } else {

    res.status(401).json({
      message:"Invalid Credentials"
    });

  }
};

module.exports = {
  registerUser,
  loginUser
};