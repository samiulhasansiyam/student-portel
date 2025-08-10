const express = require("express");
const fs = require("fs");
const path = require("path");
const app = express();

app.use(express.json());
app.use(express.static("public"));

const DATA_FILE = path.join(__dirname, "phonebook.json");

// Load contacts
function loadContacts() {
    if (!fs.existsSync(DATA_FILE)) return [];
    return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
}

// Save contacts
function saveContacts(contacts) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(contacts, null, 2));
}

// Get all contacts
app.get("/contacts", (req, res) => {
    res.json(loadContacts());
});

// Add contact
app.post("/contacts", (req, res) => {
    let contacts = loadContacts();
    const { name, number } = req.body;

    if (!name || !number) return res.status(400).json({ error: "Name and number required" });

    contacts.push({ name, number });
    contacts.sort((a, b) => a.name.localeCompare(b.name));
    saveContacts(contacts);

    res.json({ message: "Contact added successfully" });
});

// Delete contact by name
app.delete("/contacts/name/:name", (req, res) => {
    let contacts = loadContacts();
    const filtered = contacts.filter(c => c.name.toLowerCase() !== req.params.name.toLowerCase());

    if (filtered.length === contacts.length) return res.status(404).json({ error: "Contact not found" });

    saveContacts(filtered);
    res.json({ message: "Contact deleted successfully" });
});

// Search contact by name
app.get("/contacts/name/:name", (req, res) => {
    let contacts = loadContacts();
    let found = contacts.find(c => c.name.toLowerCase() === req.params.name.toLowerCase());

    if (!found) return res.status(404).json({ error: "Contact not found" });

    res.json(found);
});

// Search contact by number
app.get("/contacts/number/:number", (req, res) => {
    let contacts = loadContacts();
    let found = contacts.find(c => c.number === req.params.number);

    if (!found) return res.status(404).json({ error: "Contact not found" });

    res.json(found);
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
