
const dns = require('node:dns');


// MongoDB Atlas DNS resolution fix (active by default for environments where SRV query fails; set CUSTOM_DNS=false in AWS VPC if using internal Route 53 resolver)
if (process.env.CUSTOM_DNS !== 'false') {
  try {
    dns.setServers(['8.8.8.8', '1.1.1.1']);
  } catch (dnsErr) {
    console.warn('[server] Notice: Could not set custom DNS servers:', dnsErr.message);
  }
}

const path = require('node:path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const contactRoutes = require('./routes/contact');

const app = express();

// Trust reverse proxy (e.g. Nginx, AWS ALB) for accurate client IP in rate limiting
app.set('trust proxy', 1);
const PORT = process.env.PORT || 5000;

const MONGODB_URI =
  process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/talktous';

// Allow requests from all origins
// Configure CORS to support environment-based allowed origins with local development fallback
const rawCorsOrigin = process.env.CORS_ORIGIN;
let corsOptions;

if (!rawCorsOrigin || rawCorsOrigin.trim() === '*') {
  corsOptions = { origin: '*' };
} else {
  const allowedOrigins = rawCorsOrigin
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean);

  corsOptions = {
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);
      if (allowedOrigins.includes(origin) || allowedOrigins.includes('*')) {
        return callback(null, true);
      }
      if (process.env.NODE_ENV !== 'production' && /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) {
        return callback(null, true);
      }
      return callback(new Error(`Origin ${origin} not allowed by CORS`));
    },
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'x-admin-key'],
    credentials: true,
  };
}

app.use(cors(corsOptions));




app.use(express.json({ limit: '10kb' })); 

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    status: 'ok',
    dbState: mongoose.connection.readyState
  });
});

// Contact routes
app.use('/api/contact', contactRoutes);

// 404 fallback
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Central error handler
app.use((err, req, res, next) => {
  console.error(err);

  res.status(500).json({
    success: false,
    message: 'Internal server error'
  });
});

// Start server
async function start() {
  try {
    await mongoose.connect(MONGODB_URI);

    console.log('Connected to MongoDB');

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('Failed to connect to MongoDB:', err);
    process.exit(1);
  }
}

start();
