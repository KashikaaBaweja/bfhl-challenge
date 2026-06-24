# Chitkara BFHL Challenge

Full-stack monorepo for the Chitkara Full Stack Engineering Challenge (Round 1).

## Project Structure

```
/
├── backend/          # Express.js REST API
│   ├── server.js
│   ├── processor.js
│   └── package.json
├── frontend/         # Plain HTML/CSS/JS SPA
│   ├── index.html
│   ├── styles.css
│   ├── app.js
│   └── config.js
├── package.json
└── README.md
```

## Quick Start (Local)

### 1. Install dependencies

```bash
npm run install:all
```

### 2. Update your identity fields

Edit `backend/server.js` and replace:

- `user_id` → `fullname_ddmmyyyy` (example: `johndoe_17091999`)
- `email_id` → your college email
- `college_roll_number` → your roll number

### 3. Start the API

```bash
npm start
```

API runs at `http://localhost:3000`

### 4. Open the frontend

Serve the frontend locally, for example:

```bash
npx serve frontend
```

Then open the printed URL in your browser.

For local testing, keep `frontend/config.js` as:

```js
window.API_BASE_URL = "http://localhost:3000";
```

## API

### `POST /bfhl`

**Request**

```json
{
  "data": ["A->B", "A->C", "B->D"]
}
```

**Response includes**

- Identity fields (`user_id`, `email_id`, `college_roll_number`)
- `hierarchies` — tree/cycle analysis per connected group
- `invalid_entries` — malformed inputs
- `duplicate_edges` — repeated edges after the first occurrence
- `summary` — `total_trees`, `total_cycles`, `largest_tree_root`

## Deployment Checklist

### Backend (Render / Railway / Vercel serverless / etc.)

1. Deploy the `backend` folder as a Node.js app
2. Set start command: `node server.js`
3. Ensure CORS is enabled (already configured)
4. Copy your hosted API base URL (example: `https://your-api.onrender.com`)

### Frontend (Netlify / Vercel / GitHub Pages / etc.)

1. Deploy the `frontend` folder as a static site
2. Update `frontend/config.js`:

```js
window.API_BASE_URL = "https://your-api.onrender.com";
```

3. Redeploy frontend after updating the API URL

## Submission

Submit these three URLs in the official form:

1. **Hosted API base URL** — evaluator calls `<your-api-url>/bfhl`
2. **Hosted frontend URL**
3. **Public GitHub repository URL**

## What You Must Do

1. Replace identity placeholders in `backend/server.js`
2. Push this repo to a **public GitHub repository**
3. Host backend and frontend on any provider (Render + Netlify is a common combo)
4. Point frontend `config.js` to your live API URL
5. Test with the sample input in the UI before submitting
6. Submit all three URLs in the challenge form

## Notes

- API must respond in under 3 seconds for up to 50 nodes
- Do not hardcode responses; logic is fully dynamic
- Valid edge format: single uppercase letters with `->` (example: `A->B`)
# bfhl-challenge
