
// Display expenses in the table
function displayExpenses() {

    const table = document.getElementById("expenseTable");

    const search = document.getElementById("searchInput")
        .value.toLowerCase();

    const status = document.getElementById("statusFilter").value;

    // Get expenses from shared storage.js
    const allExpenses = getExpenses();

    table.innerHTML = "";

    // Apply search and status filter
    const filteredExpenses = allExpenses.filter(expense => {

        const matchesSearch =
            expense.employee.toLowerCase().includes(search) ||
            expense.title.toLowerCase().includes(search);

        const matchesStatus =
            status === "All" || expense.status === status;

        return matchesSearch && matchesStatus;
    });

    // Display message if no records are found
    if (filteredExpenses.length === 0) {
        table.innerHTML =
            `<tr><td colspan="6">No expenses found.</td></tr>`;
        return;
    }

    // Display expense records
    filteredExpenses.forEach(expense => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${expense.employee}</td>
            <td>${expense.title}</td>
            <td>${expense.category}</td>
            <td>₹${Number(expense.amount).toLocaleString("en-IN")}</td>
            <td>${expense.date}</td>
            <td>
                <span class="status ${expense.status.toLowerCase()}">
                    ${expense.status}
                </span>
            </td>
        `;

        table.appendChild(row);
    });
}

// Search functionality
document.getElementById("searchInput")
    .addEventListener("input", displayExpenses);

// Status filter functionality
document.getElementById("statusFilter")
    .addEventListener("change", displayExpenses);

// Display records when page loads
displayExpenses();
