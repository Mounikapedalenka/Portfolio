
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
const nodemailer = require("nodemailer");

dotenv.config();

const connectDB = require("./config/db");
const contactRoutes = require("./routes/contactRoutes");

const app = express();

// CORS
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

// Database
connectDB();

// Contact Routes
app.use("/api/contact", contactRoutes);

// Test Email Route
app.get("/test-email", async (req, res) => {
  try {
    console.log("Testing Gmail connection...");

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    await transporter.verify();

    console.log("Gmail authentication successful!");

    const info = await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: "Portfolio Email Test",
      text: "Your portfolio email configuration is working!"
    });

    console.log("Email accepted:", info.messageId);

    res.status(200).json({
      success: true,
      message: "Test email sent!",
      messageId: info.messageId
    });

  } catch (error) {
    console.error("EMAIL TEST ERROR:", error);

    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Home Route
app.get("/", (req, res) => {
  res.send("Portfolio backend is running");
});

// Server
const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
