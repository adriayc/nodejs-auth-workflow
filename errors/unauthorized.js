const { StatusCodes } = require('http-status-codes');
// Custom api error
const CustomAPIError = require('./custom-api');

class UnauthorizedError extends CustomAPIError {
  constructor(message) {
    super(message);
    this.statusCode = StatusCodes.FORBIDDEN; // 403
  }
}

module.exports = UnauthorizedError;
