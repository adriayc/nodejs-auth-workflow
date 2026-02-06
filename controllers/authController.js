const { StatusCodes } = require('http-status-codes');
// Models
const User = require('../models/User');
// Custom errors
const CustomError = require('../errors');
// Utils
const { createTokenUser, attachCookiesToResponse } = require('../utils');

const register = async (req, res) => {
  const { email, name, password } = req.body;

  // Validate the email is unique
  const emailAlreadyExists = await User.findOne({ email });
  if (emailAlreadyExists) {
    throw new CustomError.BadRequestError('Email already exists');
  }

  // First registered user is an admin
  const isFirstAccount = (await User.countDocuments({})) === 0;
  const role = isFirstAccount ? 'admin' : 'user';

  const user = await User.create({ name, email, password, role });

  const tokenUser = createTokenUser(user);
  // Create JWT and Attach token to cookie
  attachCookiesToResponse({ res, user: tokenUser });

  res.status(StatusCodes.CREATED).json({ user: tokenUser });
};

const login = async (req, res) => {
  const { email, password } = req.body;

  // Validate email and password
  if (!email || !password) {
    throw new CustomError.BadRequestError('Please provide email and password');
  }

  // Validate user
  const user = await User.findOne({ email });
  if (!user) {
    throw new CustomError.UnauthenticatedError('Invalid credentials');
  }

  // Compare password
  const isPasswordCorrect = await user.comparePassword(password);
  if (!isPasswordCorrect) {
    throw new CustomError.UnauthenticatedError('Invalid credentials');
  }

  const tokenUser = createTokenUser(user);
  // Create token and Attach token to cookie
  attachCookiesToResponse({ res, user: tokenUser });

  res.status(StatusCodes.OK).json({ user: tokenUser });
};

const logout = (req, res) => {
  // Attach token to cookie
  res.cookie('token', 'logout', {
    httpOnly: true,
    // expires: new Date(Date.now() + 1000 + 5), // 5 seconds
    expires: new Date(Date.now()),
  });

  res.status(StatusCodes.OK).json('user logged out!');
};

module.exports = {
  register,
  login,
  logout,
};
