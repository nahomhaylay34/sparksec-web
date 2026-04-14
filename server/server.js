import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import nodemailer from 'nodemailer';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

// Nodemailer transporter using Gmail App Password
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASS,
  },
});

// Verify the transporter connection on startup
transporter.verify((error) => {
  if (error) {
    console.error('❌ Mail transporter error:', error.message);
  } else {
    console.log('✅ Mail server is ready to send emails');
  }
});

// POST /send-email endpoint
app.post('/send-email', async (req, res) => {
  const { name, email, phone, location, service, message } = req.body;

  // Basic validation
  if (!name || !email || !phone || !location || !message) {
    return res.status(400).json({ success: false, error: 'All fields are required.' });
  }

  const mailOptions = {
    from: `"SparkSec Website" <${process.env.GMAIL_USER}>`,
    to: process.env.RECIPIENT_EMAIL,
    replyTo: email,
    subject: `New Client Request from ${name} - SparkSec`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e0e0e0; border-radius: 8px; overflow: hidden;">
        <div style="background: linear-gradient(135deg, #1e3a5f, #0d1f3c); padding: 24px; text-align: center;">
          <h1 style="color: #ffffff; margin: 0; font-size: 22px;">⚡ New Client Inquiry</h1>
          <p style="color: #93c5fd; margin: 8px 0 0;">SparkSec Security Solutions</p>
        </div>
        <div style="padding: 24px; background: #f9f9f9;">
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 10px; font-weight: bold; color: #374151; width: 140px;">Full Name</td>
              <td style="padding: 10px; color: #111827;">${name}</td>
            </tr>
            <tr style="background: #fff;">
              <td style="padding: 10px; font-weight: bold; color: #374151;">Email</td>
              <td style="padding: 10px; color: #111827;"><a href="mailto:${email}">${email}</a></td>
            </tr>
            <tr>
              <td style="padding: 10px; font-weight: bold; color: #374151;">Phone</td>
              <td style="padding: 10px; color: #111827;">${phone}</td>
            </tr>
            <tr style="background: #fff;">
              <td style="padding: 10px; font-weight: bold; color: #374151;">City/Location</td>
              <td style="padding: 10px; color: #111827;">${location}</td>
            </tr>
            <tr>
              <td style="padding: 10px; font-weight: bold; color: #374151;">Service Required</td>
              <td style="padding: 10px; color: #111827;">${service}</td>
            </tr>
          </table>
          <div style="margin-top: 20px; background: #fff; border-left: 4px solid #3b82f6; padding: 16px; border-radius: 4px;">
            <p style="font-weight: bold; color: #374151; margin: 0 0 8px;">Their Message:</p>
            <p style="color: #111827; margin: 0; line-height: 1.6;">${message}</p>
          </div>
        </div>
        <div style="padding: 16px; background: #f3f4f6; text-align: center;">
          <p style="color: #6b7280; margin: 0; font-size: 13px;">This email was sent from the SparkSec website contact form.</p>
        </div>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    res.status(200).json({ success: true, message: 'Email sent successfully!' });
  } catch (error) {
    console.error('Error sending mail:', error.message);
    res.status(500).json({ success: false, error: 'Failed to send email. Please try again.' });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 SparkSec Mail Server running on http://localhost:${PORT}`);
});
