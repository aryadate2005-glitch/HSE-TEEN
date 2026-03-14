const nodemailer = require('nodemailer');

// Create transporter
const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
};

// Send email verification
const sendVerificationEmail = async (email, name, token) => {
  const transporter = createTransporter();
  const verifyUrl = `${process.env.FRONTEND_URL}/verify-email/${token}`;

  await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to: email,
    subject: 'HSE System - Verify Your Email',
    html: `
      <h2>Hello ${name},</h2>
      <p>Please verify your email by clicking the link below:</p>
      <a href="${verifyUrl}" style="
        background:#2563eb;color:white;padding:12px 24px;
        text-decoration:none;border-radius:6px;display:inline-block;margin:16px 0;">
        Verify Email
      </a>
      <p>This link expires in 24 hours.</p>
      <p>If you did not register, ignore this email.</p>
    `,
  });
};

// Send password reset email
const sendPasswordResetEmail = async (email, name, token) => {
  const transporter = createTransporter();
  const resetUrl = `${process.env.FRONTEND_URL}/reset-password/${token}`;

  await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to: email,
    subject: 'HSE System - Password Reset Request',
    html: `
      <h2>Hello ${name},</h2>
      <p>You requested a password reset. Click the link below:</p>
      <a href="${resetUrl}" style="
        background:#dc2626;color:white;padding:12px 24px;
        text-decoration:none;border-radius:6px;display:inline-block;margin:16px 0;">
        Reset Password
      </a>
      <p>This link expires in 1 hour.</p>
      <p>If you did not request this, ignore this email.</p>
    `,
  });
};

module.exports = { sendVerificationEmail, sendPasswordResetEmail };