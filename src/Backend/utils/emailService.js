const nodemailer = require('nodemailer');

// Create transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// Send verification email
const sendVerificationEmail = async (email, verificationToken) => {
    const verificationUrl = `http://localhost:5173/verify/${verificationToken}?email=${encodeURIComponent(email)}`;
  
  const mailOptions = {
    from: `"SmartShop AI" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: 'Verify Your SmartShop AI Account',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 10px;">
        <h1 style="color: #E8175D; text-align: center;">Welcome to SmartShop AI!</h1>
        <p style="font-size: 16px; line-height: 1.5;">Thank you for signing up! Please verify your email address by clicking the button below:</p>
        <div style="text-align: center; margin: 30px 0;">
          <a href="${verificationUrl}" style="display: inline-block; padding: 12px 24px; background-color: #E8175D; color: white; text-decoration: none; border-radius: 6px; font-weight: bold;">Verify Email</a>
        </div>
        <p style="font-size: 14px; color: #666;">Or copy this link: <span style="word-break: break-all;">${verificationUrl}</span></p>
        <p style="font-size: 14px; color: #666;">This link expires in 24 hours.</p>
        <hr style="margin: 20px 0; border: none; border-top: 1px solid #e0e0e0;" />
        <p style="font-size: 12px; color: #999; text-align: center;">If you didn't create an account, please ignore this email.</p>
      </div>
    `
  };
  
  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('Email sending failed:', error);
    return { success: false, error: error.message };
  }
};

// Send password reset email
const sendResetPasswordEmail = async (email, resetToken) => {
  const resetUrl = `http://localhost:5173/reset-password/${resetToken}`;
  
  const mailOptions = {
    from: `"SmartShop AI" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: 'Reset Your SmartShop AI Password',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 10px;">
        <h1 style="color: #E8175D; text-align: center;">Reset Your Password</h1>
        <p style="font-size: 16px; line-height: 1.5;">You requested to reset your password. Click the button below to set a new password:</p>
        <div style="text-align: center; margin: 30px 0;">
          <a href="${resetUrl}" style="display: inline-block; padding: 12px 24px; background-color: #E8175D; color: white; text-decoration: none; border-radius: 6px; font-weight: bold;">Reset Password</a>
        </div>
        <p style="font-size: 14px; color: #666;">Or copy this link: <span style="word-break: break-all;">${resetUrl}</span></p>
        <p style="font-size: 14px; color: #666;">This link expires in 1 hour.</p>
        <hr style="margin: 20px 0;" />
        <p style="font-size: 12px; color: #999; text-align: center;">If you didn't request this, please ignore this email.</p>
      </div>
    `
  };
  
  await transporter.sendMail(mailOptions);
};

module.exports = { 
  sendVerificationEmail, 
  sendResetPasswordEmail  // Add this export
};

module.exports = { 
  sendVerificationEmail,
  sendResetPasswordEmail 
};