const { StatusCodes } = require('http-status-codes');

const errorHandlerMiddleware = (err, req, res, next) => {
  let customError = {
    // Set default
    statusCode: err.statusCode || StatusCodes.INTERNAL_SERVER_ERROR,
    msg: err.message || 'Something went wrong try again later',
  };

  // Validation error (mongoose)
  if (err.name === 'ValidationError') {
    customError.statusCode = StatusCodes.BAD_REQUEST; // 400
    customError.msg = Object.values(err.errors)
      .map((item) => item.message)
      .join(',');
  }
  // Duplicate error (mongoose)
  if (err.code && err.code === 11000) {
    customError.statusCode = StatusCodes.BAD_REQUEST; // 400
    customError.msg = `Duplicate value entered for ${Object.keys(err.keyValue)} field, please choose another value`;
  }
  // Cast error (mongoose)
  if (err.name === 'CastError') {
    customError.statusCode = StatusCodes.NOT_FOUND; // 404
    customError.msg = `No item found with id; ${err.value}`;
  }

  return res.status(customError.statusCode).json({ msg: customError.msg });
};

module.exports = errorHandlerMiddleware;
