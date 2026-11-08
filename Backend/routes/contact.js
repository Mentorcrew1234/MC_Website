// const express = require('express');
// const rateLimit = require('express-rate-limit');
// const Contact = require('../models/Contact');

// const router = express.Router();

// // Prevent basic form-spam abuse: 5 submissions per 15 minutes per IP
// const contactLimiter = rateLimit({
//   windowMs: 15 * 60 * 1000,
//   max: 5,
//   standardHeaders: true,
//   legacyHeaders: false,
//   message: { success: false, message: 'Too many submissions. Please try again later.' },
// });

// // POST /api/contact
// router.post('/', contactLimiter, async (req, res) => {
//   try {
//     const { name, email, company, topic, message } = req.body;

//     if (!name || !email || !message) {
//       return res.status(400).json({
//         success: false,
//         message: 'Name, email, and message are required.',
//       });
//     }

//     const contact = await Contact.create({
//       name,
//       email,
//       company,
//       topic,
//       message,
//       ip: req.ip,
//       userAgent: req.get('user-agent'),
//     });

//     return res.status(201).json({
//       success: true,
//       message: 'Thanks! We received your message.',
//       data: {
//         id: contact._id,
//         createdAt: contact.createdAt,
//       },
//     });
//   } catch (err) {
//     // Mongoose validation errors (bad email format, missing enum value, etc.)
//     if (err.name === 'ValidationError') {
//       const details = Object.values(err.errors).map((e) => e.message);
//       return res.status(400).json({ success: false, message: details.join(', ') });
//     }

//     console.error('Contact submission error:', err);
//     return res.status(500).json({ success: false, message: 'Something went wrong. Please try again.' });
//   }
// });

// // GET /api/contact  (simple listing, useful for an internal dashboard later)
// router.get('/', async (req, res) => {
//   try {
//     const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
//     const limit = Math.min(parseInt(req.query.limit, 10) || 20, 100);

//     const [items, total] = await Promise.all([
//       Contact.find()
//         .sort({ createdAt: -1 })
//         .skip((page - 1) * limit)
//         .limit(limit),
//       Contact.countDocuments(),
//     ]);

//     return res.json({ success: true, page, limit, total, data: items });
//   } catch (err) {
//     console.error('Contact fetch error:', err);
//     return res.status(500).json({ success: false, message: 'Something went wrong.' });
//   }
// });

// module.exports = router;





const express = require('express');
const rateLimit = require('express-rate-limit');
const mongoose = require('mongoose');
const Contact = require('../models/Contact');
const { sendContactNotification } = require('../utils/mailer');

const router = express.Router();

// Prevent basic form-spam abuse: 5 submissions per 15 minutes per IP
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many submissions. Please try again later.' },
});

const EMAIL_REGEX = /^\S+@\S+\.\S+$/;

// POST /api/contact
router.post('/', contactLimiter, async (req, res) => {
  try {
    const { name, email, company, topic, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, and message are required.',
      });
    }

    if (typeof name !== 'string' || name.trim().length === 0 || name.length > 120) {
      return res.status(400).json({
        success: false,
        message: 'Name must be between 1 and 120 characters.',
      });
    }

    if (typeof email !== 'string' || !EMAIL_REGEX.test(email.trim())) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address.',
      });
    }

    if (typeof message !== 'string' || message.trim().length === 0 || message.length > 3000) {
      return res.status(400).json({
        success: false,
        message: 'Message must be between 1 and 3000 characters.',
      });
    }

    const trimmedTopic = (topic || 'Learning Programs').trim();
    if (Contact.HELP_OPTIONS && !Contact.HELP_OPTIONS.includes(trimmedTopic)) {
      return res.status(400).json({
        success: false,
        message: `Topic must be one of: ${Contact.HELP_OPTIONS.join(', ')}`,
      });
    }

    let savedContact = null;
    let databasePersisted = false;

    // Check if MongoDB is actually connected and ready
    if (mongoose.connection.readyState === 1) {
      try {
        savedContact = await Contact.create({
          name: name.trim(),
          email: email.trim(),
          company: company ? company.trim() : '',
          topic: trimmedTopic,
          message: message.trim(),
          ip: req.ip,
          userAgent: req.get('user-agent'),
        });
        databasePersisted = true;
      } catch (dbErr) {
        if (dbErr.name === 'ValidationError') {
          const details = Object.values(dbErr.errors).map((e) => e.message);
          return res.status(400).json({ success: false, message: details.join(', ') });
        }
        console.error('Database persistence failed:', dbErr.message);
      }
    } else {
      console.warn('MongoDB connection is not active (readyState:', mongoose.connection.readyState, '); proceeding to email fallback.');
    }

    // Attempt email notification dispatch
    let emailDispatched = false;
    try {
      await sendContactNotification({
        name: name.trim(),
        email: email.trim(),
        company: company ? company.trim() : '',
        topic: trimmedTopic,
        message: message.trim(),
      });
      emailDispatched = true;
    } catch (mailErr) {
      console.error('Email dispatch failed:', mailErr.message || mailErr);
    }

    // Clearly distinguish database-persisted enquiries, email-only fallback, and complete failure
    if (databasePersisted) {
      return res.status(201).json({
        success: true,
        message: 'Thanks! We received your message.',
        data: {
          id: savedContact._id,
          createdAt: savedContact.createdAt,
          databasePersisted: true,
          emailDispatched,
        },
      });
    }

    if (emailDispatched) {
      // Email fallback accepted by mail service, but database persistence was not available
      return res.status(200).json({
        success: true,
        message: 'Thanks! We received your message via email notification.',
        data: {
          databasePersisted: false,
          emailDispatched: true,
          notice: 'Enquiry dispatched via email fallback; database storage is currently offline.',
        },
      });
    }

    // Both database persistence and email dispatch failed
    return res.status(503).json({
      success: false,
      message: 'Submission failed. Unable to record your message or dispatch email notification. Please try again or email us directly at hello@mentorcrew.co.',
      details: {
        databasePersisted: false,
        emailDispatched: false,
      },
    });
  } catch (err) {
    console.error('Contact submission error:', err);
    return res.status(500).json({ success: false, message: 'Something went wrong. Please try again.' });
  }
});

// GET /api/contact  (simple listing, useful for an internal dashboard later)
router.get('/', async (req, res) => {
  try {
    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.min(parseInt(req.query.limit, 10) || 20, 100);

    const [items, total] = await Promise.all([
      Contact.find()
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit),
      Contact.countDocuments(),
    ]);

    return res.json({ success: true, page, limit, total, data: items });
  } catch (err) {
    console.error('Contact fetch error:', err);
    return res.status(500).json({ success: false, message: 'Something went wrong.' });
  }
});

module.exports = router;