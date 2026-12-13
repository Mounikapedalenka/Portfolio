
const Contact = require("../models/Contact");

// HTML escape helper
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

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address"
      });
    }

    if (!process.env.RESEND_API_KEY) {
      console.error("RESEND_API_KEY is missing");

      return res.status(500).json({
        success: false,
        message: "Email service is not configured"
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

    // Send email through Resend HTTPS API
    console.log("3. Sending email through Resend");

    const response = await fetch(
      "https://api.resend.com/emails",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          from: "Portfolio <onboarding@resend.dev>",
          to: [process.env.EMAIL_USER],
          reply_to: email,
          subject: `New Portfolio Message from ${name}`,
          text: `
New portfolio contact message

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
            </div>
          `
        })
      }
    );

    const result = await response.json();

    if (!response.ok) {
      console.error("4. RESEND ERROR:", result);

      return res.status(201).json({
        success: true,
        emailSent: false,
        message: "Message saved, but email delivery failed."
      });
    }

    console.log("4. EMAIL ACCEPTED BY RESEND");
    console.log("Resend Email ID:", result.id);

    return res.status(201).json({
      success: true,
      emailSent: true,
      message: "Your message has been sent successfully!"
    });

  } catch (error) {
    console.error("CONTACT FORM ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong."
    });
  }
};

module.exports = { submitContact };
