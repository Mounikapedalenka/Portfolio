
const Contact = require("../models/Contact");

const submitContact = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all fields",
      });
    }

    // 1. Save contact details in MongoDB
    const newContact = await Contact.create({
      name,
      email,
      message,
    });

    console.log("Contact saved successfully:", newContact._id);

    // 2. Send email using Resend
    let emailSent = false;

    try {
      const emailResponse = await fetch(
        "https://api.resend.com/emails",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: "Portfolio <onboarding@resend.dev>",
            to: [process.env.EMAIL_USER],
            reply_to: email,
            subject: `New Portfolio Message from ${name}`,
            text: `
Name: ${name}
Email: ${email}
Message: ${message}
            `,
          }),
        }
      );

      const emailResult = await emailResponse.json();

      if (emailResponse.ok) {
        emailSent = true;
        console.log("Email sent successfully:", emailResult.id);
      } else {
        console.error("Resend error:", emailResult);
      }
    } catch (emailError) {
      console.error("Email error:", emailError.message);
    }

    // 3. Respond to frontend
    return res.status(201).json({
      success: true,
      message: "Message sent successfully!",
      emailSent,
      contactId: newContact._id,
    });

  } catch (error) {
    console.error("Contact submission error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to send message. Please try again.",
    });
  }
};

module.exports = { submitContact };
