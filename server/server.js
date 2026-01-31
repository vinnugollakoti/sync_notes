const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const formRoutes = require("./form_routes");

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// routes
app.use("/form", formRoutes);

// MongoDB connection
mongoose
  .connect(
    "mongodb+srv://vinnugollakoti:vinnu1244@cluster0.cwivpr4.mongodb.net/SyncNotes")
  .then(() => {
    console.log("MongoDB connected");
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });

// start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
