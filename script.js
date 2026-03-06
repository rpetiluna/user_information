const nameInput = document.getElementById("name");
const ageInput = document.getElementById("age");
const addressInput = document.getElementById("address");
const emailInput = document.getElementById("email");
const button = document.getElementById("submit");
const message = document.getElementById("message");
const output = document.getElementById("output");

nameInput.addEventListener("input", function () {
    if (nameInput.value.length < 3) {
        message.textContent = "Name must be at least 3 characters.";
    } else {
        message.textContent = "";
    }
});

button.addEventListener("click", function () {

    if (nameInput.value === "" || 
        ageInput.value === "" || 
        addressInput.value === "" ||
        emailInput.value === "") {

        message.textContent = "Please fill out all fields.";
        output.textContent = "";
        return;
    }

    if (ageInput.value <= 0) {
        message.textContent = "Age must be greater than 0.";
        output.textContent = "";
        return;
    }

    if (!emailInput.value.includes("@")) {
        message.textContent = "Enter a valid email address.";
        output.textContent = "";
        return;
    }

    message.textContent = "";

    output.innerHTML =
        "<strong>Name:</strong> " + nameInput.value + "<br>" +
        "<strong>Age:</strong> " + ageInput.value + "<br>" +
        "<strong>Address:</strong> " + addressInput.value + "<br>" +
        "<strong>Email:</strong> " + emailInput.value + "<br><br>" +
        "<button id='deleteBtn'>Delete</button>";

    const deleteBtn = document.getElementById("deleteBtn");

    deleteBtn.addEventListener("click", function () {
        output.innerHTML = "";
        nameInput.value = "";
        ageInput.value = "";
        addressInput.value = "";
        emailInput.value = "";
        message.textContent = "";
    });
});