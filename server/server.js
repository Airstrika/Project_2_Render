import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// Example route
app.get("/api/hello", (req, res) => {
  res.json({ message: "Hello from the backend!" });
});

// Test POST route
app.post("/api/echo", (req, res) => {
  res.json({ youSent: req.body });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
