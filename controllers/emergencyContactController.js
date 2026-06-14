const EmergencyContact = require("../models/EmergencyContact");

// 1. Add Emergency Contact
const addContact = async (req, res) => {
  try {
    const { name, phone, relationship } = req.body;

    if (!name || !phone || !relationship) {
      return res.status(400).json({
        message: "name, phone and relationship are required"
      });
    }

    const contact = await EmergencyContact.create({
      userId: req.user.id,
      name,
      phone,
      relationship
    });

    res.status(201).json({
      message: "Emergency contact added successfully",
      contact
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 2. Get All Contacts — logged in user's contacts
const getContacts = async (req, res) => {
  try {
    const contacts = await EmergencyContact.find({ userId: req.user.id })
      .sort({ createdAt: -1 });

    res.status(200).json({ contacts });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 3. Update Contact
const updateContact = async (req, res) => {
  try {
    const { name, phone, relationship } = req.body;

    const contact = await EmergencyContact.findById(req.params.id);

    if (!contact) {
      return res.status(404).json({ message: "Contact not found" });
    }

    // Only owner can update
    if (contact.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorized" });
    }

    contact.name = name || contact.name;
    contact.phone = phone || contact.phone;
    contact.relationship = relationship || contact.relationship;
    await contact.save();

    res.status(200).json({
      message: "Contact updated successfully",
      contact
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 4. Delete Contact
const deleteContact = async (req, res) => {
  try {
    const contact = await EmergencyContact.findById(req.params.id);

    if (!contact) {
      return res.status(404).json({ message: "Contact not found" });
    }

    // Only owner can delete
    if (contact.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await contact.deleteOne();

    res.status(200).json({
      message: "Contact deleted successfully"
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  addContact,
  getContacts,
  updateContact,
  deleteContact
};