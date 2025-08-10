async function loadContacts() {
    let res = await fetch("/contacts");
    let contacts = await res.json();

    let list = document.getElementById("contactList");
    list.innerHTML = "";
    contacts.forEach(c => {
        let li = document.createElement("li");
        li.innerHTML = `${c.name} - ${c.number} <button onclick="deleteContact('${c.name}')">Delete</button>`;
        list.appendChild(li);
    });
}

async function addContact() {
    let name = document.getElementById("addName").value;
    let number = document.getElementById("addNumber").value;

    await fetch("/contacts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, number })
    });

    loadContacts();
}

async function deleteContact(name) {
    await fetch(`/contacts/name/${name}`, { method: "DELETE" });
    loadContacts();
}

async function searchContact() {
    let query = document.getElementById("searchInput").value;
    let res = await fetch(`/contacts/name/${query}`);
    if (res.ok) {
        let data = await res.json();
        document.getElementById("searchResult").innerText = `${data.name} - ${data.number}`;
    } else {
        res = await fetch(`/contacts/number/${query}`);
        if (res.ok) {
            let data = await res.json();
            document.getElementById("searchResult").innerText = `${data.name} - ${data.number}`;
        } else {
            document.getElementById("searchResult").innerText = "Contact not found!";
        }
    }
}

loadContacts();
