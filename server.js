import express from 'express';
import nodemailer from 'nodemailer';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Configure nodemailer transporter with Gmail SMTP
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_APP_PASSWORD,
  },
});

// Verify transporter configuration
transporter.verify((error, success) => {
  if (error) {
    console.error('Error configuring email transporter:', error);
  } else {
    console.log('Email server is ready to send messages');
  }
});

// Contact form endpoint
app.post('/api/contact', async (req, res) => {
  const { name, email, phone, company, service, message } = req.body;

  // Validate required fields
  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      message: 'Name, email, and message are required fields.'
    });
  }

  // Email content for the site owner
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: process.env.EMAIL_USER,
    replyTo: email,
    subject: `New Contact Form Submission from ${name}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
        <h2 style="color: #22c55e; border-bottom: 2px solid #22c55e; padding-bottom: 10px;">New Contact Form Submission</h2>

        <div style="margin: 20px 0;">
          <h3 style="color: #333; margin-bottom: 15px;">Contact Details:</h3>

          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 10px; background-color: #f9f9f9; font-weight: bold; width: 150px;">Name:</td>
              <td style="padding: 10px; background-color: #f9f9f9;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 10px; font-weight: bold;">Email:</td>
              <td style="padding: 10px;"><a href="mailto:${email}" style="color: #22c55e;">${email}</a></td>
            </tr>
            ${phone ? `
            <tr>
              <td style="padding: 10px; background-color: #f9f9f9; font-weight: bold;">Phone:</td>
              <td style="padding: 10px; background-color: #f9f9f9;">${phone}</td>
            </tr>
            ` : ''}
            ${company ? `
            <tr>
              <td style="padding: 10px; font-weight: bold;">Company:</td>
              <td style="padding: 10px;">${company}</td>
            </tr>
            ` : ''}
            ${service ? `
            <tr>
              <td style="padding: 10px; background-color: #f9f9f9; font-weight: bold;">Service:</td>
              <td style="padding: 10px; background-color: #f9f9f9;">${service}</td>
            </tr>
            ` : ''}
          </table>
        </div>

        <div style="margin: 20px 0;">
          <h3 style="color: #333; margin-bottom: 10px;">Message:</h3>
          <div style="padding: 15px; background-color: #f9f9f9; border-left: 4px solid #22c55e; border-radius: 4px;">
            ${message.replace(/\n/g, '<br>')}
          </div>
        </div>

        <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e0e0e0; color: #666; font-size: 12px;">
          <p>This email was sent from the LunovaDigital contact form.</p>
          <p>Sent on: ${new Date().toLocaleString('en-US', {
            dateStyle: 'full',
            timeStyle: 'short'
          })}</p>
        </div>
      </div>
    `,
    text: `
New Contact Form Submission

Contact Details:
- Name: ${name}
- Email: ${email}
${phone ? `- Phone: ${phone}` : ''}
${company ? `- Company: ${company}` : ''}
${service ? `- Service: ${service}` : ''}

Message:
${message}

---
Sent from LunovaDigital contact form
Date: ${new Date().toLocaleString()}
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log('Email sent successfully to:', process.env.EMAIL_USER);

    res.status(200).json({
      success: true,
      message: 'Your message has been sent successfully! We\'ll get back to you within 24 hours.'
    });
  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to send message. Please try again later or contact us directly at lunovadigital031@gmail.com'
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`Contact form API available at http://localhost:${PORT}/api/contact`);
});
