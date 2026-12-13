
// const express = require("express");
// const cors = require("cors");
// const dotenv = require("dotenv");

// dotenv.config();

// const connectDB = require("./config/db");
// const contactRoutes = require("./routes/contactRoutes");

// const app = express();

// // CORS Configuration
// app.use(cors({
//   origin: [
//     "http://localhost:5173",
//     "http://localhost:3000",
//     "https://mounika-pedalenka.vercel.app"
//   ],
//   methods: ["GET", "POST", "PUT", "DELETE"],
//   allowedHeaders: ["Content-Type"]
// }));

// app.use(express.json());

// // Database Connection
// connectDB();

// // Contact Routes
// app.use("/api/contact", contactRoutes);

// app.get("/", (req, res) => {
//   res.send("Portfolio backend is running");
// });

// const PORT = process.env.PORT || 8080;

// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });



const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const connectDB = require("./config/db");
const contactRoutes = require("./routes/contactRoutes");

const app = express();

// CORS Configuration
app.use(cors({
  origin: [
    "http://localhost:5173",
    "http://localhost:3000",
    "https://mounika-pedalenka.vercel.app"
  ],
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type"]
}));

app.use(express.json());

// Connect MongoDB
connectDB();

// Contact Routes
app.use("/api/contact", contactRoutes);

// Home Route
app.get("/", (req, res) => {
  res.send("Portfolio backend is running successfully!");
});

// Server
const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
