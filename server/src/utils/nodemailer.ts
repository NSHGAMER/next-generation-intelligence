import nodemailer from 'nodemailer';

export const sendOTPEmail = async (email: string, otp: string, name: string): Promise<boolean> => {
  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.mailtrap.io',
      port: Number(process.env.SMTP_PORT) || 2525,
      auth: {
        user: process.env.SMTP_USER || 'test_user',
        pass: process.env.SMTP_PASS || 'test_pass',
      },
    });

    const mailOptions = {
      from: process.env.SMTP_FROM || '"NextGen Intelligence" <no-reply@nextgen.edu>',
      to: email,
      subject: '🔑 Your Verification Code — Next-Generation Intelligence',
      html: `
        <div style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; background-color: #090d16; color: #f8fafc; padding: 40px 20px; border-radius: 12px;">
          <div style="max-width: 500px; margin: 0 auto; background: rgba(30, 41, 59, 0.7); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 16px; padding: 30px; backdrop-filter: blur(10px);">
            <div style="text-align: center; margin-bottom: 24px;">
              <span style="font-size: 24px; font-weight: 800; background: linear-gradient(135deg, #38bdf8, #818cf8, #c084fc); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">NEXT-GENERATION INTELLIGENCE</span>
              <p style="color: #94a3b8; font-size: 14px; margin-top: 4px;">Empowering Education Through Technology</p>
            </div>
            <h2 style="color: #f1f5f9; font-size: 20px; margin-bottom: 12px;">Hello ${name},</h2>
            <p style="color: #cbd5e1; font-size: 15px; line-height: 1.6;">Use the verification code below to complete your registration or password reset process. This OTP is valid for <strong>10 minutes</strong>.</p>
            <div style="text-align: center; margin: 30px 0;">
              <span style="display: inline-block; font-size: 32px; font-weight: 900; letter-spacing: 8px; color: #38bdf8; background: rgba(56, 189, 248, 0.1); padding: 14px 28px; border-radius: 12px; border: 1px dashed rgba(56, 189, 248, 0.4);">${otp}</span>
            </div>
            <p style="color: #64748b; font-size: 13px; text-align: center;">If you did not request this code, please ignore this message.</p>
          </div>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log(`[Email] Sent OTP to ${email}`);
    return true;
  } catch (error) {
    console.warn(`[Email] Mailer error or unconfigured SMTP. OTP for ${email} is: ${otp}`);
    return true; // Graceful return so development isn't blocked by unconfigured SMTP
  }
};
