const express = require('express');
const cors = require('cors');
const path = require('path');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const rateLimit = require('express-rate-limit');
const helmet = require('helmet');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 3001;
const JWT_SECRET = process.env.JWT_SECRET || 'vardham-admin-secret-change-me';
const RECAPTCHA_SECRET = process.env.RECAPTCHA_SECRET || '';
const NODE_ENV = process.env.NODE_ENV || 'development';

// ── Utility: sanitize input ──
function sanitize(str) {
  if (typeof str !== 'string') return '';
  return str.replace(/[<>]/g, '').trim().substring(0, 1000);
}

// ── Middleware ──
app.use(helmet({
  contentSecurityPolicy: false,
  crossOriginEmbedderPolicy: false,
}));
app.use(cors());
app.use(express.json({ limit: '1mb' }));

// Rate limiting — 30 requests per minute per IP for API
const apiLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests, please try again later.' },
});
app.use('/api', apiLimiter);

// Stricter rate limit for form submissions
const formLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 10,
  message: { error: 'Too many submissions, please try again later.' },
});

// ── Serve admin panel ──
app.use('/admin', express.static(path.join(__dirname, 'admin')));

// ── Serve frontend build (production) ──
const distPath = path.join(__dirname, '..', 'dist');
app.use(express.static(distPath));

// ── reCAPTCHA verification helper ──
async function verifyRecaptcha(token) {
  if (!RECAPTCHA_SECRET) return true; // Skip if not configured
  try {
    const response = await fetch(
      `https://www.google.com/recaptcha/api/siteverify?secret=${RECAPTCHA_SECRET}&response=${token}`
    );
    const data = await response.json();
    return data.success && data.score >= 0.3;
  } catch (err) {
    console.error('reCAPTCHA verification failed:', err);
    return true; // Fail open — don't block real users if Google is down
  }
}

// ══════════════════════════════════════════════════════════
//  PUBLIC ROUTES
// ══════════════════════════════════════════════════════════

// POST /api/inquiries — Save an inquiry (from contact or plot form)
app.post('/api/inquiries', formLimiter, async (req, res) => {
  try {
    const { name, phone, email, company, interest, message, plot_id, plot_area, plot_sector, source, recaptchaToken } = req.body;

    // Verify reCAPTCHA
    if (RECAPTCHA_SECRET && recaptchaToken) {
      const isHuman = await verifyRecaptcha(recaptchaToken);
      if (!isHuman) {
        return res.status(403).json({ error: 'Spam detected. Please try again.' });
      }
    }

    const sName = sanitize(name);
    const sPhone = sanitize(phone);
    const sSource = sanitize(source);

    if (!sName || !sPhone || !sSource) {
      return res.status(400).json({ error: 'Name, phone, and source are required.' });
    }
    if (!['contact_form', 'plot_inquiry', 'brochure_download'].includes(sSource)) {
      return res.status(400).json({ error: 'Invalid source.' });
    }

    const stmt = db.prepare(`
      INSERT INTO inquiries (name, phone, email, company, interest, message, plot_id, plot_area, plot_sector, source)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const result = stmt.run(
      sName,
      sPhone,
      sanitize(email),
      sanitize(company),
      sanitize(interest),
      sanitize(message),
      sanitize(plot_id) || null,
      sanitize(plot_area),
      sanitize(plot_sector),
      sSource
    );

    if (NODE_ENV !== 'production') {
      console.log(`📩 Inquiry #${result.lastInsertRowid} — ${sName} | ${sPhone} | ${sSource}`);
    }

    res.status(201).json({ success: true, id: result.lastInsertRowid });
  } catch (err) {
    console.error('Error saving inquiry:', err);
    res.status(500).json({ error: 'Failed to save inquiry.' });
  }
});

// GET /api/plots — Get all plot statuses (public)
app.get('/api/plots', (req, res) => {
  try {
    const plots = db.prepare('SELECT plot_id, status FROM plot_statuses').all();
    res.json(plots);
  } catch (err) {
    console.error('Error fetching plots:', err);
    res.status(500).json({ error: 'Failed to fetch plots.' });
  }
});

// POST /api/track-visitor — Track a visitor
app.post('/api/track-visitor', formLimiter, (req, res) => {
  try {
    const { page_visited, device_type, screen_width, referrer } = req.body;
    const ip = req.headers['x-forwarded-for']?.split(',')[0]?.trim() || req.socket.remoteAddress || '';
    const user_agent = sanitize((req.headers['user-agent'] || '').substring(0, 500));

    const stmt = db.prepare(`
      INSERT INTO visitors (ip_address, page_visited, device_type, user_agent, screen_width, referrer)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    stmt.run(
      sanitize(ip),
      sanitize(page_visited) || '/',
      sanitize(device_type) || 'unknown',
      user_agent,
      parseInt(screen_width) || 0,
      sanitize(referrer) || ''
    );

    res.status(201).json({ success: true });
  } catch (err) {
    console.error('Error tracking visitor:', err);
    res.status(500).json({ error: 'Failed to track visitor.' });
  }
});

// ══════════════════════════════════════════════════════════
//  ADMIN ROUTES
// ══════════════════════════════════════════════════════════

// Auth Middleware
function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  try {
    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, JWT_SECRET);
    req.adminId = decoded.id;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
}

// POST /api/admin/login
app.post('/api/admin/login', (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password are required.' });
    }

    const user = db.prepare('SELECT * FROM admin_users WHERE username = ?').get(sanitize(username));
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials.' });
    }

    const isMatch = bcrypt.compareSync(password, user.password_hash);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid credentials.' });
    }

    const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET, { expiresIn: '24h' });
    res.json({ token, username: user.username });
  } catch (err) {
    console.error('Error during login:', err);
    res.status(500).json({ error: 'Login failed.' });
  }
});

// GET /api/inquiries — List all inquiries (admin only)
app.get('/api/inquiries', authMiddleware, (req, res) => {
  try {
    const inquiries = db.prepare('SELECT * FROM inquiries ORDER BY created_at DESC').all();
    res.json(inquiries);
  } catch (err) {
    console.error('Error fetching inquiries:', err);
    res.status(500).json({ error: 'Failed to fetch inquiries.' });
  }
});

// GET /api/visitors — List all visitors (admin only)
app.get('/api/visitors', authMiddleware, (req, res) => {
  try {
    const visitors = db.prepare('SELECT * FROM visitors ORDER BY created_at DESC LIMIT 500').all();
    const totalCount = db.prepare('SELECT COUNT(*) as count FROM visitors').get().count;
    const todayCount = db.prepare("SELECT COUNT(*) as count FROM visitors WHERE date(created_at) = date('now')").get().count;
    res.json({ visitors, totalCount, todayCount });
  } catch (err) {
    console.error('Error fetching visitors:', err);
    res.status(500).json({ error: 'Failed to fetch visitors.' });
  }
});

// PUT /api/plots/:id/status — Update plot status (admin only)
app.put('/api/plots/:id/status', authMiddleware, (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['Available', 'Reserved', 'Sold'].includes(status)) {
      return res.status(400).json({ error: 'Status must be Available, Reserved, or Sold.' });
    }

    const plotId = sanitize(id);
    const existing = db.prepare('SELECT plot_id FROM plot_statuses WHERE plot_id = ?').get(plotId);
    if (existing) {
      db.prepare('UPDATE plot_statuses SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE plot_id = ?').run(status, plotId);
    } else {
      db.prepare('INSERT INTO plot_statuses (plot_id, status) VALUES (?, ?)').run(plotId, status);
    }

    res.json({ success: true, plot_id: plotId, status });
  } catch (err) {
    console.error('Error updating plot status:', err);
    res.status(500).json({ error: 'Failed to update plot status.' });
  }
});

// DELETE /api/inquiries/:id — Delete an inquiry (admin only)
app.delete('/api/inquiries/:id', authMiddleware, (req, res) => {
  try {
    const { id } = req.params;
    const result = db.prepare('DELETE FROM inquiries WHERE id = ?').run(parseInt(id));
    if (result.changes === 0) {
      return res.status(404).json({ error: 'Inquiry not found.' });
    }
    res.json({ success: true });
  } catch (err) {
    console.error('Error deleting inquiry:', err);
    res.status(500).json({ error: 'Failed to delete inquiry.' });
  }
});

// ── Catch-all: serve index.html for client-side routing ──
app.get('*', (req, res) => {
  // Don't catch API or admin routes
  if (req.path.startsWith('/api') || req.path.startsWith('/admin')) {
    return res.status(404).json({ error: 'Not found' });
  }
  res.sendFile(path.join(distPath, 'index.html'));
});

// ── Start Server ──
app.listen(PORT, () => {
  console.log(`\n🚀 Vardham Server running on port ${PORT}`);
  console.log(`📊 Admin: /admin`);
  console.log(`📡 API: /api`);
  console.log(`🌍 Environment: ${NODE_ENV}\n`);
});
