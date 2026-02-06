const { StatusCodes } = require('http-status-codes');
// Custom api error
const CustomAPIError = require('./custom-api');

class BadRequestError extends CustomAPIError {
  constructor(message) {
    super(message);
    this.statusCode = StatusCodes.BAD_REQUEST; // 400
  }
}

module.exports = BadRequestError;
