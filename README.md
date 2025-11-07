# CHFI Consent Form - Deployable on Render

This is a minimal repo containing:

- `public/index.html` — the consent & incident intake form (single file).
- `server.js` — minimal Express server that serves the form and saves submissions to `submissions/`.
- `package.json` — Node metadata.
- `.gitignore` — ignores node_modules and submissions.

## Usage (local)

1. Install dependencies:
   ```
   npm install
   ```

2. Run server:
   ```
   node server.js
   ```

3. Open http://localhost:3000

## Deploy to Render

1. Push to GitHub.
2. Create a new **Web Service** on Render connected to the repo.
3. Build command: `npm install`
4. Start command: `node server.js`

Important notes:
- `submissions/` is not committed and is local to the server instance. For production, use persistent storage (S3 or DB).
- Review legal compliance (DPDP 2023, Evidence Act Section 65B) with your lawyer before collecting sensitive data.
