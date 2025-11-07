// server.js
const express = require('express');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, 'submissions');

if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

app.use(express.json({ limit: '20mb' }));
app.use(express.urlencoded({ extended: false }));

app.use('/', express.static(path.join(__dirname, 'public')));

app.post('/api/submit-intake', (req, res) => {
  try {
    const data = req.body || {};
    const metadata = {
      receivedAt: new Date().toISOString(),
      ip: req.headers['x-forwarded-for'] || req.socket.remoteAddress,
      userAgent: req.get('User-Agent') || '',
    };
    const record = { metadata, data };
    const hashSuffix = crypto.randomBytes(6).toString('hex');
    const filename = `${new Date().toISOString().replace(/[:.]/g,'-')}_${hashSuffix}.json`;
    const filepath = path.join(DATA_DIR, filename);
    const tmpPath = filepath + '.tmp';
    fs.writeFileSync(tmpPath, JSON.stringify(record, null, 2), { flag: 'w' });
    fs.renameSync(tmpPath, filepath);
    const fileBuf = fs.readFileSync(filepath);
    const sha256 = crypto.createHash('sha256').update(fileBuf).digest('hex');
    const logLine = `${new Date().toISOString()} ${filename} sha256:${sha256}\n`;
    fs.appendFileSync(path.join(DATA_DIR, 'ingest.log'), logLine);
    res.json({ ok: true, filename, sha256 });
  } catch (err) {
    console.error('submit error', err);
    res.status(500).json({ ok: false, error: 'server_error' });
  }
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
