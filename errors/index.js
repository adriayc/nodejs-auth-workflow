const CustomAPIError = require('./custom-api');
const BadRequestError = require('./bad-request');
const UnauthenticatedError = require('./Unauthenticated');
const UnauthorizedError = require('./unauthorized');
const notFoundError = require('./not-found');

module.exports = {
  CustomAPIError,
  BadRequestError,
  UnauthenticatedError,
  UnauthorizedError,
  notFoundError,
};
