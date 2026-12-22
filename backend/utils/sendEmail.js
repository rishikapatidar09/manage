
const sendEmail = async ({ to, subject, message }) => {

  // Email service can be connected later.
  // Nodemailer or another email provider is required.

  console.log("Email notification:", {
    to,
    subject,
    message
  });

};

export default sendEmail;
