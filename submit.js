
const form = document.getElementById("expenseForm");

const employeeName = document.getElementById("employeeName");
const expenseTitle = document.getElementById("expenseTitle");
const category = document.getElementById("category");
const amount = document.getElementById("amount");
const date = document.getElementById("date");
const description = document.getElementById("description");

const today = new Date();
const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

date.max = localToday;

// Live expense preview

function updatePreview() {

    document.getElementById("previewName").textContent =
        employeeName.value.trim() || "Your name";

    document.getElementById("previewTitle").textContent =
        expenseTitle.value.trim() || "Not entered yet";

    document.getElementById("previewCategory").textContent =
        category.value || "Not selected";

    document.getElementById("previewAmount").textContent =
        "₹" + (Number(amount.value) > 0
            ? Number(amount.value).toLocaleString("en-IN", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            })
            : "0.00");

    document.getElementById("previewDate").textContent =
        date.value
            ? new Date(date.value + "T00:00:00").toLocaleDateString("en-IN")
            : "Not selected";

    const icons = {
        "Travel": "🚕",
        "Food": "🍔",
        "Accommodation": "🏨",
        "Office Supplies": "📦",
        "Entertainment": "🎟️",
        "Other": "📋"
    };

    document.getElementById("previewCategoryIcon").textContent =
        icons[category.value] || "📁";

    document.getElementById("charCount").textContent =
        description.value.length;
}

// Listen for changes

[employeeName, expenseTitle, category, amount, date, description]
.forEach(input => {
    input.addEventListener("input", updatePreview);
    input.addEventListener("change", updatePreview);
});

// Clear individual error messages

function clearErrors() {
    document.querySelectorAll(".field-error").forEach(error => {
        error.textContent = "";
    });
}

function showError(id, message) {
    document.getElementById(id).textContent = message;
}

// Form validation

form.addEventListener("submit", function(event) {

    event.preventDefault();
    clearErrors();

    let valid = true;

    if (employeeName.value.trim().length < 2) {
        showError("employeeError", "Enter a valid employee name.");
        valid = false;
    }

    if (expenseTitle.value.trim() === "") {
        showError("titleError", "Expense title is required.");
        valid = false;
    }

    if (category.value === "") {
        showError("categoryError", "Please select a category.");
        valid = false;
    }

    if (amount.value === "" ||
        !Number.isFinite(Number(amount.value)) ||
        Number(amount.value) <= 0) {
        showError("amountError", "Enter an amount greater than zero.");
        valid = false;
    }

    if (date.value === "") {
        showError("dateError", "Please select an expense date.");
        valid = false;
    } else if (date.value > localToday) {
        showError("dateError", "Future dates are not allowed.");
        valid = false;
    }

    if (description.value.trim().length < 5) {
        showError("descriptionError",
            "Description must contain at least 5 characters.");
        valid = false;
    }

    if (!valid) {
        const firstError = document.querySelector(
            ".field-error:not(:empty)"
        );

        if (firstError) {
            firstError.parentElement.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        }

        return;
    }

    // Collect expense details

    const expenseData = {
        employeeName: employeeName.value.trim(),
        expenseTitle: expenseTitle.value.trim(),
        category: category.value,
        amount: Number(amount.value),
        date: date.value,
        description: description.value.trim()
    };

    console.log("Expense Details:", expenseData);

    // Show success notification

    const toast = document.getElementById("toast");

    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 3500);

    // Reset form

    form.reset();
    clearErrors();
    updatePreview();

});

// Initial preview

updatePreview();
