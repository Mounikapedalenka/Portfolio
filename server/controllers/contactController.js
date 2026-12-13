
const Contact = require("../models/Contact");
const nodemailer = require("nodemailer");

const submitContact = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }

    console.log("1. Contact request received");

    const contact = new Contact({ name, email, message });

    await contact.save();

    console.log("2. Contact saved:", contact._id);
    console.log("3. Starting email process");

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    const info = await transporter.sendMail({
      from: `"Portfolio Website" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,
      replyTo: email,
      subject: `New Portfolio Message from ${name}`,
      text: `
Name: ${name}
Email: ${email}

Message:
${message}
      `
    });

    console.log("4. EMAIL ACCEPTED:", info.messageId);
    console.log("5. Accepted recipients:", info.accepted);
    console.log("6. Rejected recipients:", info.rejected);

    return res.status(201).json({
      success: true,
      emailSent: true,
      message: "Contact message submitted successfully"
    });

  } catch (error) {
    console.error("CONTACT EMAIL ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong",
      error: error.message
    });
  }
};

module.exports = { submitContact };
