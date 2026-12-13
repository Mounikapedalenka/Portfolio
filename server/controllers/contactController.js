
const Contact = require("../models/Contact");
const nodemailer = require("nodemailer");

// Gmail Transporter
const transporter = nodemailer.createTransport({
  service: "gmail",

  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  },

  connectionTimeout: 15000,
  greetingTimeout: 15000,
  socketTimeout: 20000
});

// Submit Contact Form
const submitContact = async (req, res) => {
  try {
    console.log("1. Contact request received");

    const { name, email, message } = req.body;

    // Validate fields
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }

    // Validate email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address"
      });
    }

    // Check environment variables
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.error("Email credentials are missing");

      return res.status(500).json({
        success: false,
        message: "Email configuration is missing"
      });
    }

    // Save contact in MongoDB
    const contact = new Contact({
      name,
      email,
      message
    });

    await contact.save();

    console.log("2. Contact saved:", contact._id);

    // Send Email
    console.log("3. Starting email process");

    try {
      const info = await transporter.sendMail({
        from: `"Portfolio Website" <${process.env.EMAIL_USER}>`,

        to: process.env.EMAIL_USER,

        replyTo: email,

        subject: `New Portfolio Contact Message from ${name}`,

        text: `
You have received a new message from your portfolio website.

Name: ${name}

Email: ${email}

Message:
${message}
        `,

        html: `
          <div style="font-family: Arial, sans-serif; padding: 20px;">
            <h2>New Portfolio Contact Message</h2>

            <p><strong>Name:</strong> ${escapeHtml(name)}</p>

            <p><strong>Email:</strong> ${escapeHtml(email)}</p>

            <h3>Message:</h3>

            <p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>

            <hr />

            <p>Sent from your portfolio website.</p>
          </div>
        `
      });

      console.log("4. EMAIL ACCEPTED SUCCESSFULLY");
      console.log("Message ID:", info.messageId);
      console.log("Accepted recipients:", info.accepted);
      console.log("Rejected recipients:", info.rejected);

      return res.status(201).json({
        success: true,
        emailSent: true,
        message: "Your message has been sent successfully!"
      });

    } catch (emailError) {

      console.error("EMAIL SENDING FAILED");
      console.error("Error name:", emailError.name);
      console.error("Error code:", emailError.code);
      console.error("Error message:", emailError.message);

      return res.status(201).json({
        success: true,
        emailSent: false,
        message: "Your message was saved, but email notification failed."
      });
    }

  } catch (error) {

    console.error("CONTACT FORM ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to save your contact message."
    });
  }
};

// Escape HTML to prevent HTML injection in email
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    };

    return entities[char];
  });
}

module.exports = { submitContact };
