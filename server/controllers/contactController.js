
const Contact = require("../models/contact");

const submitContact = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address"
      });
    }

    const contact = new Contact({
      name,
      email,
      message
    });

    await contact.save();

    return res.status(201).json({
      success: true,
      message: "Your message has been sent successfully!"
    });

  } catch (error) {
    console.error("Contact form error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to submit your message. Please try again."
    });
  }
};

module.exports = { submitContact };
