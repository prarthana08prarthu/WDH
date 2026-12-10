
import { supabase } from './supabase.js';

// Store all expenses fetched from Supabase
let allExpenses = [];

// Get HTML elements
const table = document.getElementById("expenseTable");
const searchInput = document.getElementById("searchInput");
const statusFilter = document.getElementById("statusFilter");
const historyMessage = document.getElementById("historyMessage");

// Load all team expenses from Supabase
async function loadExpenses() {

    table.innerHTML = `
        <tr>
            <td colspan="6" style="text-align:center;">
                Loading expenses...
            </td>
        </tr>
    `;

    const { data: { session }, error: sessionError } =
        await supabase.auth.getSession();

    if (sessionError || !session) {
        table.innerHTML = `
            <tr>
                <td colspan="6">Please log in to view expenses.</td>
            </tr>
        `;
        return;
    }

    const { data, error } = await supabase
        .from('expenses')
        .select('*')
        .order('created_at', { ascending: false });

    if (error) {
        console.error("Error fetching expenses:", error.message);

        table.innerHTML = `
            <tr>
                <td colspan="6">Unable to load expenses.</td>
            </tr>
        `;

        historyMessage.textContent = error.message;
        return;
    }

    allExpenses = data || [];

    displayExpenses();
}

// Display expenses in the table
function displayExpenses() {

    const search = searchInput.value.trim().toLowerCase();
    const status = statusFilter.value;

    table.innerHTML = "";

    // Search and filter expenses
    const filteredExpenses = allExpenses.filter(expense => {

        const employee = expense.employee_name || "Unknown";

        const title = expense.title || "";

        const matchesSearch =
            employee.toLowerCase().includes(search) ||
            title.toLowerCase().includes(search);

        const matchesStatus =
            status === "All" || expense.status === status;

        return matchesSearch && matchesStatus;
    });

    // Show message if no expenses exist
    if (filteredExpenses.length === 0) {

        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 6;
        cell.textContent = "No expenses found.";

        row.appendChild(cell);
        table.appendChild(row);

        return;
    }

    // Display each expense
    filteredExpenses.forEach(expense => {

        const row = document.createElement("tr");

        const employeeCell = document.createElement("td");
        employeeCell.textContent =
            expense.employee_name || "Unknown";

        const titleCell = document.createElement("td");
        titleCell.textContent = expense.title || "-";

        const categoryCell = document.createElement("td");
        categoryCell.textContent = expense.category || "-";

        const amountCell = document.createElement("td");
        amountCell.textContent =
            "₹" + Number(expense.amount).toLocaleString("en-IN");

        const dateCell = document.createElement("td");

        const date = expense.created_at
            ? new Date(expense.created_at)
            : null;

        dateCell.textContent = date && !isNaN(date)
            ? date.toLocaleDateString("en-IN")
            : "-";

        const statusCell = document.createElement("td");

        const statusSpan = document.createElement("span");

        statusSpan.className =
            "status " + (expense.status || "Pending").toLowerCase();

        statusSpan.textContent = expense.status || "Pending";

        statusCell.appendChild(statusSpan);

        row.append(
            employeeCell,
            titleCell,
            categoryCell,
            amountCell,
            dateCell,
            statusCell
        );

        table.appendChild(row);
    });
}

// Search functionality
searchInput.addEventListener("input", displayExpenses);

// Status filter functionality
statusFilter.addEventListener("change", displayExpenses);

// Listen for new expenses and status changes
function enableRealtimeUpdates() {

    supabase
        .channel('team-expense-updates')
        .on(
            'postgres_changes',
            {
                event: '*',
                schema: 'public',
                table: 'expenses'
            },
            () => {
                console.log("Expense data changed. Refreshing history...");
                loadExpenses();
            }
        )
        .subscribe((status) => {
            console.log("Realtime status:", status);
        });
}

// Start the application
loadExpenses();
enableRealtimeUpdates();
