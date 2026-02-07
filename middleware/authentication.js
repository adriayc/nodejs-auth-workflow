// Custom errors
const CustomError = require('../errors');
// Utils
const { isTokenValid } = require('../utils');

const authenticateUser = async (req, res, next) => {
  const { accessToken, refreshToken } = req.signedCookies;

  try {
    // Access token
    if (accessToken) {
      const payload = isTokenValid(accessToken);
      req.user = payload.user;

      return next();
    }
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
