// Models
const Token = require('../models/Token');
// Custom errors
const CustomError = require('../errors');
// Utils
const { isTokenValid, attachCookiesToResponse } = require('../utils');

const authenticateUser = async (req, res, next) => {
  const { accessToken, refreshToken } = req.signedCookies;

  try {
    // Access token
    if (accessToken) {
      const payload = isTokenValid(accessToken);
      req.user = payload.user;

      return next();
    }

    // Refresh token
    const payload = isTokenValid(refreshToken);

    const existingToken = await Token.findOne({
      user: payload.user.userId,
      refreshToken: payload.refreshToken,
    });
    if (!existingToken || !existingToken.isValid) {
      throw new CustomError.UnauthenticatedError('Authentication invalid');
    }

    // Create token and Attach token to cookie
    attachCookiesToResponse({
      res,
      user: payload.user,
      refreshToken: existingToken.refreshToken,
    });

    req.user = payload.user;

    next();
  } catch (error) {
    throw new CustomError.UnauthenticatedError('Authentication invalid');
  }
};

const authorizePermissions = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      throw new CustomError.UnauthorizedError(
        'Unauthorized to access this route',
      );
    }

    next();
  };
};

module.exports = {
  authenticateUser,
  authorizePermissions,
};
