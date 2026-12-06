
const form = document.getElementById("support-form");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const issueInput = document.getElementById("issue");
const descriptionInput = document.getElementById("description");

const formMessage = document.getElementById("form-message");

// Display an error message
function showError(field, message) {
    document.getElementById(field + "-error").textContent = message;
}

// Clear an error message
function clearError(field) {
    document.getElementById(field + "-error").textContent = "";
}

// Validate the form when submitted
form.addEventListener("submit", function(event) {
    event.preventDefault();

    let isValid = true;

    formMessage.textContent = "";
    formMessage.style.color = "";

    // Check name
    if (nameInput.value.trim() === "") {
        showError("name", "Please enter your full name.");
        isValid = false;
    } else {
        clearError("name");
    }

    // Check email
    const email = emailInput.value.trim();

    if (email === "") {
        showError("email", "Please enter your email address.");
        isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showError("email", "Please enter a valid email address.");
        isValid = false;
    } else {
        clearError("email");
    }

    // Check issue selection
    if (issueInput.value === "") {
        showError("issue", "Please select an issue type.");
        isValid = false;
    } else {
        clearError("issue");
    }

    // Check description
    if (descriptionInput.value.trim() === "") {
        showError("description", "Please describe your issue.");
        isValid = false;
    } else {
        clearError("description");
    }

    // Display success message
    if (isValid) {
        formMessage.textContent =
            "Form validation successful! Your request is ready to submit.";

        formMessage.style.color = "green";
    }
});

// Automatically clear or update errors when fields are corrected
nameInput.addEventListener("input", function() {
    if (nameInput.value.trim() !== "") {
        clearError("name");
    }
});

emailInput.addEventListener("input", function() {
    const email = emailInput.value.trim();

    if (email === "") {
        showError("email", "Please enter your email address.");
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showError("email", "Please enter a valid email address.");
    } else {
        clearError("email");
    }
});

issueInput.addEventListener("change", function() {
    if (issueInput.value !== "") {
        clearError("issue");
    }
});

descriptionInput.addEventListener("input", function() {
    if (descriptionInput.value.trim() !== "") {
        clearError("description");
    }
});

// Fetch information from a public API
const fetchButton = document.getElementById("fetch-button");
const apiResult = document.getElementById("api-result");

fetchButton.addEventListener("click", function() {
    apiResult.textContent = "Loading information...";

    fetch("https://jsonplaceholder.typicode.com/posts/1")
        .then(function(response) {
            if (!response.ok) {
                throw new Error("Unable to retrieve information.");
            }

            return response.json();
        })
        .then(function(data) {
            apiResult.innerHTML = "";

            const heading = document.createElement("h3");
            heading.textContent = data.title;

            const paragraph = document.createElement("p");
            paragraph.textContent = data.body;

            apiResult.appendChild(heading);
            apiResult.appendChild(paragraph);
        })
        .catch(function(error) {
            apiResult.textContent =
                "Sorry, something went wrong while loading information.";

            console.error("API Error:", error);
        });
});
