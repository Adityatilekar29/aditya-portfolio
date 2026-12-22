
const express = require('express');
const mongoose = require('mongoose');
const nodemailer = require('nodemailer');
const Message = require('../models/Message');

const router = express.Router();

// Email validation
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// HTML special characters safe करणे
function escapeHtml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Email notification function
async function sendEmailNotification(name, email, subject, message) {

  const emailUser = process.env.EMAIL_USER;
  const emailPass = process.env.EMAIL_PASS;
  const receiverEmail = process.env.RECEIVER_EMAIL || emailUser;

  // Email settings नसतील तर email पाठवायचा नाही
  if (!emailUser || !emailPass) {
    console.log('Email credentials are missing.');
    return false;
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: emailUser,
      pass: emailPass
    }
  });

  await transporter.sendMail({
    from: emailUser,
    to: receiverEmail,
    replyTo: email,
    subject: `New Portfolio Message: ${subject}`,

    text:
      `Name: ${name}\n` +
      `Email: ${email}\n` +
      `Subject: ${subject}\n` +
      `Message: ${message}`,

    html: `
            <h2>New Portfolio Message</h2>
            <p><strong>Name:</strong> ${escapeHtml(name)}</p>
            <p><strong>Email:</strong> ${escapeHtml(email)}</p>
            <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
            <p><strong>Message:</strong></p>
            <p>${escapeHtml(message)}</p>
        `
  });

  return true;
}


// POST /api/contact
router.post('/contact', async (req, res) => {

  try {

    const name = typeof req.body.name === 'string'
      ? req.body.name.trim() : '';

    const email = typeof req.body.email === 'string'
      ? req.body.email.trim() : '';

    const subject = typeof req.body.subject === 'string'
      ? req.body.subject.trim() : '';

    const message = typeof req.body.message === 'string'
      ? req.body.message.trim() : '';


    // 1. Check empty fields
    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        error: 'Please fill all fields.'
      });
    }


    // 2. Check email
    if (!EMAIL_PATTERN.test(email)) {
      return res.status(400).json({
        success: false,
        error: 'Enter a valid email.'
      });
    }


    // 3. Check message length
    if (message.length < 10) {
      return res.status(400).json({
        success: false,
        error: 'Message must contain at least 10 characters.'
      });
    }


    // 4. Check MongoDB connection
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        success: false,
        error: 'Database is not connected.'
      });
    }


    // 5. Save message in MongoDB
    const savedMessage = await Message.create({
      name,
      email,
      subject,
      message
    });


    // 6. Send email notification
    let emailSent = false;

    try {
      emailSent = await sendEmailNotification(
        name,
        email,
        subject,
        message
      );
    } catch (emailError) {
      console.log('Email error:', emailError.message);
    }


    // 7. Send success response
    return res.status(201).json({
      success: true,
      message: 'Your message has been received.',
      emailSent: emailSent,
      data: {
        id: savedMessage._id,
        createdAt: savedMessage.createdAt
      }
    });

  } catch (error) {

    console.log('Contact API Error:', error.message);

    return res.status(500).json({
      success: false,
      error: 'Something went wrong. Please try again.'
    });
  }

});

module.exports = router;
