
const expenseList = document.getElementById("expenseList");

// Display all expense requests
function displayExpenses() {
    const expenses = getExpenses();

    expenseList.innerHTML = "";

    if (!expenses || expenses.length === 0) {
        expenseList.innerHTML = `
            <p class="decision-message">
                No expense requests found.
            </p>
        `;
        return;
    }

    expenses.forEach(expense => {
        const card = document.createElement("div");
        card.className = "expense-card";

        const status = expense.status || "Pending";
        const statusClass = status.toLowerCase();

        card.innerHTML = `
            <h4>${escapeHTML(expense.title || "Expense Request")}</h4>

            <p><strong>Employee:</strong>
                ${escapeHTML(expense.employee || "Not provided")}
            </p>

            <p><strong>Category:</strong>
                ${escapeHTML(expense.category || "Other")}
            </p>

            <p><strong>Amount:</strong>
                ₹${Number(expense.amount || 0).toLocaleString("en-IN")}
            </p>

            <p><strong>Date:</strong>
                ${escapeHTML(expense.date || "Not provided")}
            </p>

            <p>
                <strong>Status:</strong>
                <span class="status ${statusClass}">
                    ${escapeHTML(status)}
                </span>
            </p>

            ${
                status === "Pending"
                ? `
                    <div class="approval-actions">
                        <button
                            class="approve-btn"
                            onclick="approveExpense(${Number(expense.id)})">
                            Approve
                        </button>

                        <button
                            class="reject-btn"
                            onclick="rejectExpense(${Number(expense.id)})">
                            Reject
                        </button>
                    </div>
                `
                : `
                    <p class="decision-message">
                        Decision already submitted.
                    </p>
                `
            }
        `;

        expenseList.appendChild(card);
    });
}

// Protect displayed text from HTML injection
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// Approve an expense
function approveExpense(id) {
    const confirmApproval = confirm(
        "Are you sure you want to approve this expense?"
    );

    if (!confirmApproval) return;

    updateExpenseStatus(id, "Approved");

    alert("Expense approved successfully!");

    displayExpenses();
}

// Reject an expense
function rejectExpense(id) {
    const confirmRejection = confirm(
        "Are you sure you want to reject this expense?"
    );

    if (!confirmRejection) return;

    updateExpenseStatus(id, "Rejected");

    alert("Expense rejected successfully!");

    displayExpenses();
}

// Display requests when the page loads
displayExpenses();
