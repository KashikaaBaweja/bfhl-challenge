# BFHL Hierarchy Analyzer

Full-stack submission for the Chitkara Full Stack Engineering Challenge (Round 1).

## Project Structure

```
/
├── backend/
│   ├── server.js        # Express API + identity fields
│   ├── processor.js     # Validation, trees, cycles, summary
│   └── package.json
├── frontend/
│   └── index.html       # Single-file SPA (HTML + CSS + JS)
├── package.json
└── README.md
```

## Setup

```bash
cd Bajaj-Project
npm run install:all
```

## Run Locally

### 1. Start the backend

```bash
npm start
```

API runs at `http://localhost:3000`

### 2. Serve the frontend

In a new terminal:

```bash
npx serve frontend
```

Open the URL shown in the terminal.

### 3. Test in the browser

1. Open the frontend URL
2. Click **Load Sample**
3. Click **Submit**
4. Confirm the response matches the verification example below

## API Documentation

### `GET /`

Health check endpoint.

```bash
curl http://localhost:3000/
```

### `POST /bfhl`

**Headers:** `Content-Type: application/json`

**Request body:**

```json
{
  "data": ["A->B", "A->C", "B->D"]
}
```

**Response:**

```json
{
  "user_id": "kashika_02082005",
  "email_id": "kashika1949.be23@chitkara.edu.in",
  "college_roll_number": "2310991949",
  "hierarchies": [
    {
      "root": "A",
      "tree": { "A": { "B": { "D": {} }, "C": {} } },
      "depth": 3
    }
  ],
  "invalid_entries": [],
  "duplicate_edges": [],
  "summary": {
    "total_trees": 1,
    "total_cycles": 0,
    "largest_tree_root": "A"
  }
}
```

**Rules:**

- Valid edge: single uppercase letter `->` single uppercase letter (`A->B`)
- Cyclic groups: `{ "root": "X", "tree": {}, "has_cycle": true }` with no `depth`
- Non-cyclic trees: `{ "root": "A", "tree": {...}, "depth": N }` with no `has_cycle`
- CORS is enabled for all origins

## Deploy Backend (Render)

1. Push this repo to a public GitHub repository
2. Go to [render.com](https://render.com) and sign in with GitHub
3. Click **New +** → **Web Service**
4. Connect your repository
5. Configure:
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `node server.js`
6. Deploy and copy your URL, e.g. `https://bfhl-challenge.onrender.com`

Test deployed API:

```bash
curl -X POST https://YOUR-RENDER-URL.onrender.com/bfhl \
  -H "Content-Type: application/json" \
  -d '{"data":["A->B","A->C"]}'
```

## Deploy Frontend (Netlify)

1. Open `frontend/index.html`
2. Change the first line inside the `<script>` block:

```js
const API_URL = "https://YOUR-RENDER-URL.onrender.com";
```

3. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
4. Drag the `frontend` folder onto the page
5. Copy your Netlify URL

## Deploy Frontend (Vercel)

1. Update `API_URL` in `frontend/index.html`
2. Go to [vercel.com](https://vercel.com) → **Add New Project**
3. Import your GitHub repo
4. Set **Root Directory** to `frontend`
5. Deploy

## Verification Example

**Input:**

```json
["A->B","A->C","B->D","C->E","E->F","X->Y","Y->Z","Z->X","P->Q","Q->R","G->H","G->H","G->I","hello","1->2","A->"]
```

**Expected output:**

- `hierarchies`: 4 items — A (depth 4), X (cycle), P (depth 3), G (depth 2)
- `invalid_entries`: `["hello","1->2","A->"]`
- `duplicate_edges`: `["G->H"]`
- `summary`: `{ "total_trees": 3, "total_cycles": 1, "largest_tree_root": "A" }`

Run backend test:

```bash
cd backend
node -e "const {processData}=require('./processor'); console.log(JSON.stringify(processData(['A->B','A->C','B->D','C->E','E->F','X->Y','Y->Z','Z->X','P->Q','Q->R','G->H','G->H','G->I','hello','1->2','A->']).summary,null,2))"
```

## Submission

Submit these three URLs:

| Item | URL |
|------|-----|
| Hosted API | `https://your-app.onrender.com` |
| Hosted frontend | `https://your-app.netlify.app` |
| GitHub repo | `https://github.com/KashikaaBaweja/bfhl-challenge` |

## Identity

Configured in `backend/server.js`:

```js
user_id: "kashika_02082005"
email_id: "kashika1949.be23@chitkara.edu.in"
college_roll_number: "2310991949"
```
