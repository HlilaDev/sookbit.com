const nodemailer = require('nodemailer');
require('dotenv').config(); // to use environment variables

console.log("SMTP Server: ", process.env.SMTP_SERVER);  // Should print smtp.zoho.com
console.log("Email User: ", process.env.EMAIL_USER);    // Should print noreplay@sookbit.com
console.log("Email Password: ", process.env.EMAIL_PASSWORD);  // Should print app password


// Create a transporter object using your email service provider's credentials

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_SERVER,
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
  authMethod: 'PLAIN', // Explicitly specify auth method
  tls: {
    rejectUnauthorized: false,
    ciphers: 'SSLv3' // Add this for better compatibility
  }
});

// Function to send email verification
const sendVerificationEmail = (email, token) => {
  const verificationLink = `http://localhost:4200/verify-email?token=${token}`;  // Your frontend route for verification

  const mailOptions = {
    from: `"Sookbit Support" <${process.env.EMAIL_USER}>`,  // Display Name with Zoho email address
    to: email,
    subject: 'Verify Your Email Address',
    text: `Please verify your email address by clicking on the following link: ${verificationLink}`,
    html: `<p>Please verify your email address by clicking on the following link: <a href="${verificationLink}">Verify Email</a></p>`,
  };

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.log('Error sending email:', error);  // Log any errors
    } else {
      console.log('Verification email sent: ' + info.response);  // Log success
    }
  });
};

module.exports = sendVerificationEmail;
