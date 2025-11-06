import nodemailer from 'nodemailer';

const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,   // fixed
    port: Number(process.env.SMTP_PORT) || 587,
    secure: false, // Brevo uses TLS STARTTLS, not SSL
    auth: {
      user: process.env.SMTP_USER,  // fixed
      pass: process.env.SMTP_PASS   // fixed
    }
  });
};

export const sendOTPEmail = async (email, otpCode) => {
  try {
    const transporter = createTransporter();

    const mailOptions = {
      from: process.env.SENDER_EMAIL,   // better than SMTP_USER
      to: email,
      subject: 'ShareChain - Your Login Code',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #3B82F6, #14B8A6); padding: 20px; border-radius: 8px 8px 0 0;">
            <h1 style="color: white; margin: 0; text-align: center;">ShareChain</h1>
          </div>
          <div style="background: #f8f9fa; padding: 30px; border-radius: 0 0 8px 8px;">
            <h2 style="color: #333; text-align: center;">Your Login Code</h2>
            <p style="color: #666; text-align: center; font-size: 16px;">
              Use this code to access your ShareChain account:
            </p>
            <div style="background: white; border: 2px solid #3B82F6; border-radius: 8px; padding: 20px; text-align: center; margin: 20px 0;">
              <span style="font-size: 32px; font-weight: bold; color: #3B82F6; letter-spacing: 8px;">${otpCode}</span>
            </div>
            <p style="color: #888; text-align: center; font-size: 14px;">
              This code will expire in 10 minutes. Never share your code with anyone.
            </p>
          </div>
        </div>
      `
    };

    await transporter.sendMail(mailOptions);
    console.log(`📧 OTP sent to ${email}`);
  } catch (error) {
    console.error('Email sending error:', error.message);
    throw new Error('Failed to send OTP email');
  }
};
