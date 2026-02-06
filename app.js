require('dotenv').config();
require('express-async-errors');
const express = require('express');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');
const fileUpload = require('express-fileupload');
// Security packages
const rateLimiter = require('express-rate-limit');
const helmet = require('helmet');
const cors = require('cors');
const mongoSanitize = require('express-mongo-sanitize');
// Database
const connectDB = require('./db/connect');
// Middlewares
const notFoundMiddleware = require('./middleware/not-found');
const errorHandlerMiddleware = require('./middleware/error-handler');
// Routers
const authRouter = require('./routes/authRoutes');
const userRouter = require('./routes/userRoutes');

const app = express();

// Call middlewares
app.set('trust proxy', 1);
// Security packages
app.use(
  rateLimiter({
    windowMs: 15 * 60 * 1000, // 15 minutes
    limit: 60, // Limit each IP to 60 requests per `window` (here, per 15 minutes).
  }),
);
app.use(helmet());
app.use(cors());
app.use(mongoSanitize());

if (process.env.NODE_ENV === 'development') {
  app.use(morgan('tiny'));
}
app.use(express.json());
app.use(cookieParser(process.env.JWT_SECRET)); // Set secret for singing cookies
app.use(express.static('./public')); // Public folder
app.use(fileUpload()); // File upload

// Call routes
app.use('/api/v1/auth', authRouter);
app.use('/api/v1/users', userRouter);

// Call custom middlewares
app.use(notFoundMiddleware);
app.use(errorHandlerMiddleware);

const port = process.env.PORT || 5000;
const start = async () => {
  try {
    // Connect Database
    await connectDB(process.env.MONGO_URI);
    // Listen port
    app.listen(port, console.log(`Server is listening on port ${port}`));
  } catch (error) {
    console.log(error);
  }
};

start();
