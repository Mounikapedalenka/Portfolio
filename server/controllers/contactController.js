
const Contact = require("../models/Contact");
const nodemailer = require("nodemailer");

// Gmail transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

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

    // 1. Save contact message in MongoDB
    const contact = new Contact({
      name,
      email,
      message
    });

    await contact.save();

    console.log("Contact saved successfully:", contact._id);

    // 2. Check email environment variables
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.error("Email credentials are missing in Render");

      return res.status(201).json({
        success: true,
        emailSent: false,
        message: "Message saved, but email configuration is missing."
      });
    }

    // 3. Send notification email
    try {
      const info = await transporter.sendMail({
        from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
        to: "mounikapedalenka273@gmail.com",
        replyTo: email,
        subject: `New Portfolio Message from ${name}`,
        text: `
Name: ${name}
Email: ${email}

Message:
${message}
        `
      });

      console.log("EMAIL SENT SUCCESSFULLY!");
      console.log("Message ID:", info.messageId);
      console.log("Accepted:", info.accepted);

      return res.status(201).json({
        success: true,
        emailSent: true,
        message: "Your message has been sent successfully!"
      });

    } catch (emailError) {
      console.error("EMAIL SENDING FAILED:", emailError);
      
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
      message: "Unable to save your message."
    });
  }
};

module.exports = { submitContact };
