const Contact = require("../models/Contact");

exports.getAll = async (req, res) => {
  const data = await Contact.find();
  res.json(data);
};

exports.create = async (req, res) => {
  const newContact = new Contact(req.body);
  await newContact.save();
  res.json(newContact);
};

exports.delete = async (req, res) => {
  await Contact.findByIdAndDelete(req.params.id);
  res.json({ msg: "Deleted" });
};