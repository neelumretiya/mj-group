const bcrypt = require('bcryptjs');
const db = require('./db');

const ADMIN_USER = process.env.ADMIN_USER || 'admin';
const ADMIN_PASS = process.env.ADMIN_PASS || 'admin123';

console.log('🌱 Seeding database...\n');

// 1. Create admin user
const existing = db.prepare('SELECT id FROM admin_users WHERE username = ?').get(ADMIN_USER);
if (!existing) {
  const hash = bcrypt.hashSync(ADMIN_PASS, 10);
  db.prepare('INSERT INTO admin_users (username, password_hash) VALUES (?, ?)').run(ADMIN_USER, hash);
  console.log(`✅ Admin user created (username: ${ADMIN_USER})`);
} else {
  // Update password in case it changed
  const hash = bcrypt.hashSync(ADMIN_PASS, 10);
  db.prepare('UPDATE admin_users SET password_hash = ? WHERE username = ?').run(hash, ADMIN_USER);
  console.log(`ℹ️  Admin user updated (username: ${ADMIN_USER})`);
}

// 2. Seed plot statuses
const sectorConfig = {
  'U1-U5': 5,   'U6-U9': 4,   'U10-U14': 5,
  'U15-U18': 4, 'U19-U23': 5, 'U24-U27': 4,
  'U28-U32': 5, 'U33-U36': 4, 'U37-U41': 5,
};

let plotNum = 1;
let seeded = 0;
let skipped = 0;

for (const [sector, count] of Object.entries(sectorConfig)) {
  for (let i = 0; i < count; i++) {
    const plotId = `U${plotNum}`;
    const exists = db.prepare('SELECT plot_id FROM plot_statuses WHERE plot_id = ?').get(plotId);
    if (!exists) {
      db.prepare('INSERT INTO plot_statuses (plot_id, status) VALUES (?, ?)').run(plotId, 'Available');
      seeded++;
    } else {
      skipped++;
    }
    plotNum++;
  }
}

console.log(`✅ Seeded ${seeded} plot statuses (${skipped} already existed)`);
console.log(`\n🎉 Seed complete!\n`);
