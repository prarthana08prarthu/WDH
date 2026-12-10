
const expenseList = document.getElementById("expenseList");

function displayExpenses() {
    const expenses = getExpenses();

    expenseList.innerHTML = "";

    if (expenses.length === 0) {
        expenseList.innerHTML = "<p>No expense requests found.</p>";
        return;
    }

    expenses.forEach(expense => {
        const card = document.createElement("div");
        card.className = "expense-card";

        card.innerHTML = `
            <h3>${escapeHTML(expense.title)}</h3>
            <p>Employee: ${escapeHTML(expense.employee)}</p>
            <p>Category: ${escapeHTML(expense.category)}</p>
            <p>Amount: ₹${Number(expense.amount).toLocaleString("en-IN")}</p>
            <p>Date: ${escapeHTML(expense.date)}</p>
            <p>Status: <strong>${escapeHTML(expense.status)}</strong></p>

            ${
                expense.status === "Pending"
                ? `
                    <button onclick="approveExpense(${expense.id})">
                        Approve
                    </button>

                    <button onclick="rejectExpense(${expense.id})">
                        Reject
                    </button>
                `
                : "<p>Decision already submitted.</p>"
            }
        `;

        expenseList.appendChild(card);
    });
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function approveExpense(id) {
    updateExpenseStatus(id, "Approved");

    alert("Expense approved successfully!");

    displayExpenses();
}

function rejectExpense(id) {
    updateExpenseStatus(id, "Rejected");

    alert("Expense rejected!");

    displayExpenses();
}

// Display expenses when page loads
displayExpenses();
