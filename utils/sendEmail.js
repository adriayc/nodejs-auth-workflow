const nodemailer = require('nodemailer');

const sendEmail = async () => {
  let testAccount = await nodemailer.createTestAccount();

  const transporter = nodemailer.createTransport({
    host: 'smtp.ethereal.email',
    port: 587,
    auth: {
      user: 'mae.smith30@ethereal.email',
      pass: 'MNVdAxvwyxHWHEf4aX',
    },
  });

  const info = await transporter.sendMail({
    from: '"Ax2cDev" <ax2cdev@mail.com>',
    to: 'user@mail.com',
    subject: 'Testing Email ✔',
    text: 'Hello world?', // Plain-text version of the message
    html: '<b>Hello world?</b>', // HTML version of the message
  });
};

module.exports = sendEmail;
