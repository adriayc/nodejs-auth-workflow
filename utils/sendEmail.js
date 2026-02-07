const nodemailer = require('nodemailer');
// Nodemailer config
const nodemailerConfig = require('./nodemailerConfig');

const sendEmail = async ({ to, subject, html }) => {
  let testAccount = await nodemailer.createTestAccount();

  const transporter = nodemailer.createTransport(nodemailerConfig);

  return transporter.sendMail({
    from: '"Ax2cDev" <ax2cdev@mail.com>',
    to,
    subject,
    html, // HTML version of the message
    // text: 'Hello world?', // Plain-text version of the message
  });
};

module.exports = sendEmail;
