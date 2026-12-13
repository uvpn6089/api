const express = require("express");
const cors = require("cors");

const app = express();

// Use Render's assigned PORT or default to 3000 locally
const PORT = process.env.PORT || 3000;

// Allow browser requests from any origin (or replace with specific URLs for stricter access)
app.use(cors());

const users = [
  { id: 1, name: "Aarav Sharma", email: "aarav.sharma@example.com", hobby: "Photography" },
  { id: 2, name: "Meera Nair", email: "meera.nair@example.com", hobby: "Classical Guitar" },
  { id: 3, name: "Rohan Verma", email: "rohan.verma@example.com", hobby: "Chess" },
  { id: 4, name: "Ananya Iyer", email: "ananya.iyer@example.com", hobby: "Baking" },
  { id: 5, name: "Kabir Malhotra", email: "kabir.malhotra@example.com", hobby: "Cycling" },
  { id: 6, name: "Diya Kulkarni", email: "diya.kulkarni@example.com", hobby: "Watercolor Painting" },
  { id: 7, name: "Vikram Joshi", email: "vikram.joshi@example.com", hobby: "Gardening" },
  { id: 8, name: "Sara Siddiqui", email: "sara.siddiqui@example.com", hobby: "Creative Writing" },
  { id: 9, name: "Devansh Patel", email: "devansh.patel@example.com", hobby: "Badminton" },
  { id: 10, name: "Neha Gupta", email: "neha.gupta@example.com", hobby: "Origami" }
];

app.get("/", (req, res) => {
  res.json({
    message: "API is running",
    endpoints: {
      allUsers: "/api/users",
      singleUser: "/api/users/:id"
    }
  });
});

app.get("/api/users", (req, res) => {
  res.status(200).json({
    count: users.length,
    data: users
  });
});

app.get("/api/users/:id", (req, res) => {
  const userId = Number(req.params.id);
  const user = users.find((u) => u.id === userId);

  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }

  res.status(200).json({ data: user });
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
