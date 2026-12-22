
import asyncHandler from "express-async-handler";
import Contact from "../models/Contact.js";

// SEND CONTACT MESSAGE
export const createContact = asyncHandler(async (req, res) => {
  const { name, email, phone, message } = req.body;

  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    res.status(400);
    throw new Error("Please fill all required fields");
  }

  const contact = await Contact.create({
    name,
    email,
    phone: phone || "",
    message
  });

  res.status(201).json({
    success: true,
    message: "Your message has been sent successfully",
    contact
  });
});

// GET ALL CONTACT MESSAGES (ADMIN)
export const getContacts = asyncHandler(async (req, res) => {
  const contacts = await Contact.find().sort({ createdAt: -1 });

  res.status(200).json(contacts);
});

// DELETE CONTACT MESSAGE (ADMIN)
export const deleteContact = asyncHandler(async (req, res) => {
  const contact = await Contact.findById(req.params.id);

  if (!contact) {
    res.status(404);
    throw new Error("Contact message not found");
  }

  await contact.deleteOne();

  res.status(200).json({
    message: "Contact message deleted successfully"
  });
});
