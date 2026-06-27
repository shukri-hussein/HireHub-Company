const nodemailer = require('nodemailer');

let transporter = null;

const initTransporter = () => {
  if (process.env.EMAIL_HOST && process.env.EMAIL_USER && process.env.EMAIL_PASS) {
    transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: parseInt(process.env.EMAIL_PORT) || 587,
      secure: false,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });
    console.log('📧 Email service configured');
  } else {
    console.log('📧 Email service disabled (no credentials)');
  }
};

const sendEmail = async (to, subject, html) => {
  if (!transporter) {
    console.log(`📧 [MOCK] Would send to: ${to} - Subject: ${subject}`);
    return { success: true, mock: true };
  }

  try {
    const info = await transporter.sendMail({
      from: process.env.EMAIL_FROM || 'noreply@hirehub.com',
      to,
      subject,
      html
    });
    console.log(`✅ Email sent: ${info.messageId}`);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error(`❌ Email error: ${error.message}`);
    return { success: false, error: error.message };
  }
};

initTransporter();

module.exports = { sendEmail };