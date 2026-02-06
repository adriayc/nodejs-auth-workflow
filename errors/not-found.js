const { StatusCodes } = require('http-status-codes');
// Custom api error
const CustomAPIError = require('./custom-api');

class notFoundError extends CustomAPIError {
  constructor(message) {
    super(message);
    this.statusCode = StatusCodes.NOT_FOUND; // 404
  }
}

module.exports = notFoundError;
