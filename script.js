
// Get expenses from LocalStorage
function getDashboardExpenses() {
    try {
        return JSON.parse(localStorage.getItem("expenses")) || [];
    } catch (error) {
        console.error("Unable to load expenses:", error);
        return [];
    }
}

// Update dashboard details
function updateDashboard() {

    const expenses = getDashboardExpenses();

    // Calculate total expense amount
    const total = expenses.reduce((sum, expense) => {
        return sum + Number(expense.amount || 0);
    }, 0);

    // Count expense statuses
    const pending = expenses.filter(
        expense => (expense.status || "Pending") === "Pending"
    ).length;

    const approved = expenses.filter(
        expense => expense.status === "Approved"
    ).length;

    const rejected = expenses.filter(
        expense => expense.status === "Rejected"
    ).length;

    // Display dashboard statistics
    const totalElement = document.getElementById("totalExpenses");
    const pendingElement = document.getElementById("pendingCount");
    const approvedElement = document.getElementById("approvedCount");
    const rejectedElement = document.getElementById("rejectedCount");

    if (totalElement) {
        totalElement.textContent =
            "₹" + total.toLocaleString("en-IN");
    }

    if (pendingElement) {
        pendingElement.textContent = pending;
    }

    if (approvedElement) {
        approvedElement.textContent = approved;
    }

    if (rejectedElement) {
        rejectedElement.textContent = rejected;
    }

    // Display recent expenses
    const recentExpenses = document.getElementById("recentExpenses");

    if (!recentExpenses) return;

    recentExpenses.innerHTML = "";

    if (expenses.length === 0) {
        recentExpenses.innerHTML = `
            <tr>
                <td colspan="4" class="empty">
                    No expenses submitted yet.
                </td>
            </tr>
        `;
        return;
    }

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

// Run dashboard when page loads
updateDashboard();
