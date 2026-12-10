
// Check whether the logged-in user is a manager
const userRole = sessionStorage.getItem("role");

if (userRole !== "manager") {

    alert("Access Denied! Only managers can access this page.");

    // Redirect unauthorized users to login
    window.location.href = "login.html";

} else {

    // Get all expenses (if storage.js is loaded)
    if (typeof getExpenses === "function") {

        const expenses = getExpenses();

        // Count pending expenses
        const pending = expenses.filter(
            expense => expense.status === "Pending"
        ).length;

        // Count approved expenses
        const approved = expenses.filter(
            expense => expense.status === "Approved"
        ).length;

        // Display counts if dashboard elements exist
        const pendingElement = document.getElementById("pendingCount");
        const approvedElement = document.getElementById("approvedCount");

        if (pendingElement) {
            pendingElement.textContent = pending;
        }

        if (approvedElement) {
            approvedElement.textContent = approved;
        }
    }
}
