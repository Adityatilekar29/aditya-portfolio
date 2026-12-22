
const express = require('express');
const mongoose = require('mongoose');
const Message = require('../models/Message');

const router = express.Router();

// Email validation
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Make HTML content safe
function escapeHtml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Send email notification using Resend API
async function sendEmailNotification(name, email, subject, message) {

  const apiKey = process.env.RESEND_API_KEY;
  const receiverEmail = process.env.RECEIVER_EMAIL;

  // Skip email if settings are missing
  if (!apiKey || !receiverEmail) {
    console.log('Resend email settings are missing.');
    return false;
  }

  const response = await fetch('https://api.resend.com/emails', {

    method: 'POST',

    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json'
    },

    body: JSON.stringify({

      from: 'Aditya Portfolio <onboarding@resend.dev>',

      to: [receiverEmail],

      reply_to: email,

      subject: `New Portfolio Message: ${subject}`,

      text:
        `Name: ${name}\n` +
        `Email: ${email}\n` +
        `Subject: ${subject}\n` +
        `Message: ${message}`,

      html: `
                <div style="font-family:Arial,sans-serif;line-height:1.6;">
                    <h2>New Portfolio Message</h2>

                    <p><strong>Name:</strong> ${escapeHtml(name)}</p>

                    <p><strong>Email:</strong> ${escapeHtml(email)}</p>

                    <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>

                    <hr />

                    <p><strong>Message:</strong></p>

                    <p>${escapeHtml(message)}</p>
                </div>
            `
    })
  });

  const result = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(result.message || 'Resend email failed.');
  }

  console.log('Email notification sent successfully.');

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


    // 2. Validate email
    if (!EMAIL_PATTERN.test(email)) {

      return res.status(400).json({
        success: false,
        error: 'Enter a valid email.'
      });

    }


    // 3. Validate message length
    if (message.length < 10) {

      return res.status(400).json({
        success: false,
        error: 'Message must contain at least 10 characters.'
      });

    }


    // 4. Check database connection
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


    // 7. Send response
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
