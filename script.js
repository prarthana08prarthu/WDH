// Get expenses saved in LocalStorage
const expenses = JSON.parse(localStorage.getItem("expenses")) || [];

// Calculate total amount
const total = expenses.reduce((sum, expense) => {
    return sum + Number(expense.amount || 0);
}, 0);

// Calculate request counts
const pending = expenses.filter(e => e.status === "Pending").length;
const approved = expenses.filter(e => e.status === "Approved").length;
const rejected = expenses.filter(e => e.status === "Rejected").length;

// Display dashboard values
document.getElementById("totalExpenses").textContent =
    "₹" + total.toLocaleString("en-IN");

document.getElementById("pendingCount").textContent = pending;
document.getElementById("approvedCount").textContent = approved;
document.getElementById("rejectedCount").textContent = rejected;

// Display recent expenses
const recentExpenses = document.getElementById("recentExpenses");

if (expenses.length > 0) {
    recentExpenses.innerHTML = "";

    expenses.slice(-5).reverse().forEach(expense => {
        const row = document.createElement("tr");

        const values = [
            expense.title || expense.description || "Expense",
            expense.category || "Other",
            "₹" + Number(expense.amount || 0).toLocaleString("en-IN"),
            expense.status || "Pending"
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        recentExpenses.appendChild(row);
    });
}