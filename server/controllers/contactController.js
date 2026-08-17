const crypto = require("crypto");
const store = require("../utils/store");

async function sendContact(req, res, next) {
  try {
    const { name, email, phone, message, carId } = req.body;
    const contacts = await store.read("contacts");

    const entry = {
      id: crypto.randomUUID(),
      name: String(name).trim(),
      email: String(email).trim(),
      phone: phone ? String(phone).trim() : "",
      message: String(message).trim(),
      carId: carId || null,
      createdAt: new Date().toISOString()
    };

    contacts.push(entry);
    await store.write("contacts", contacts);

    // NOTE: no email/SMS provider is wired up in this environment (no
    // outbound network access to configure/test one). Wire a provider such
    // as Resend, SendGrid or Twilio here in production — see README.

    res.status(201).json({ success: true, data: { id: entry.id } });
  } catch (err) {
    next(err);
  }
}

module.exports = { sendContact };
