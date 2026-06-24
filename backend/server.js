const express = require("express");
const cors = require("cors");
const { processData } = require("./processor");

const app = express();
const PORT = process.env.PORT || 3000;

const IDENTITY = {
  user_id: "kashika_02082005",
  email_id: "kashika1949.be23@chitkara.edu.in",
  college_roll_number: "2310991949",
};

app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => {
  res.json({ status: "ok", message: "BFHL API is running. POST to /bfhl" });
});

app.post("/bfhl", (req, res) => {
  try {
    const { data } = req.body;

    if (!Array.isArray(data)) {
      return res.status(400).json({
        error: 'Request body must include a "data" array of node strings.',
      });
    }

    const result = processData(data);

    res.json({
      ...IDENTITY,
      ...result,
    });
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`BFHL API running on port ${PORT}`);
  });
}

module.exports = app;
