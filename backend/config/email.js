import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

// Ensure environment variables are loaded
dotenv.config();

// Create transporter function
const createTransporter = () => {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.log('⚠️  Email credentials not found in .env file');
    return null;
  }

  const cleanPassword = process.env.EMAIL_PASS.replace(/\s/g, '');
  
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: cleanPassword
    }
  });

  return transporter;
};

// Initialize transporter
let transporter = createTransporter();

// Verify transporter on startup
if (transporter) {
  transporter.verify((error, success) => {
    if (error) {
      console.error('❌ Email transporter error:', error.message);
      console.log('\n📧 To fix email:');
      console.log('1. Go to: https://myaccount.google.com/apppasswords');
      console.log('2. Generate new App Password');
      console.log('3. Update EMAIL_PASS in backend/.env');
      console.log('4. Restart server\n');
      transporter = null; // Disable email if verification fails
    } else {
      console.log('✅ Email server is ready to send OTP emails');
    }
  });
} else {
  console.log('⚠️  Email not configured - OTP will be logged to console');
}

export const sendOTPEmail = async (email, otp) => {
  try {
    // Check if transporter is available
    if (!transporter) {
      console.log('\n' + '='.repeat(60));
      console.log('📧 OTP EMAIL (Console Mode - Email Not Configured)');
      console.log('='.repeat(60));
      console.log(`To: ${email}`);
      console.log(`OTP Code: ${otp}`);
      console.log('Valid for: 5 minutes');
      console.log('='.repeat(60) + '\n');
      return { messageId: 'console-mode' };
    }

    // Send email
    const mailOptions = {
      from: {
        name: 'ResumeBuilder',
        address: process.env.EMAIL_USER
      },
      to: email,
      subject: 'Your ResumeBuilder Verification Code',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background-color: #111827; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
            .content { background-color: #f9fafb; padding: 30px; border-radius: 0 0 8px 8px; }
            .otp-box { background-color: white; border: 2px solid #111827; padding: 20px; text-align: center; margin: 20px 0; border-radius: 8px; }
            .otp-code { font-size: 32px; font-weight: bold; letter-spacing: 8px; color: #111827; }
            .footer { text-align: center; margin-top: 20px; color: #6b7280; font-size: 12px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1 style="margin: 0;">ResumeBuilder</h1>
            </div>
            <div class="content">
              <h2 style="color: #111827;">Verify Your Email</h2>
              <p>Hello,</p>
              <p>Thank you for signing up with ResumeBuilder. To complete your registration, please use the verification code below:</p>
              
              <div class="otp-box">
                <div style="color: #6b7280; font-size: 14px; margin-bottom: 10px;">Your Verification Code</div>
                <div class="otp-code">${otp}</div>
              </div>
              
              <p><strong>This code will expire in 5 minutes.</strong></p>
              <p>If you didn't request this code, please ignore this email.</p>
              
              <div class="footer">
                <p>© 2026 ResumeBuilder. All rights reserved.</p>
              </div>
            </div>
          </div>
        </body>
        </html>
      `,
      text: `Your ResumeBuilder verification code is: ${otp}\n\nThis code will expire in 5 minutes.\n\nIf you didn't request this code, please ignore this email.`
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('✅ OTP email sent successfully to:', email);
    console.log('📧 Message ID:', info.messageId);
    return info;
  } catch (error) {
    console.error('❌ Error sending email:', error.message);
    
    // Fallback: Log OTP to console
    console.log('\n' + '='.repeat(60));
    console.log('📧 OTP EMAIL (Fallback - Email Failed)');
    console.log('='.repeat(60));
    console.log(`To: ${email}`);
    console.log(`OTP Code: ${otp}`);
    console.log('Valid for: 5 minutes');
    console.log(`Error: ${error.message}`);
    console.log('='.repeat(60) + '\n');
    
    return { messageId: 'console-fallback' };
  }
};
