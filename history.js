
import { supabase } from './supabase.js';

// Store all expenses
let allExpenses = [];

// Get HTML elements
const table = document.getElementById("expenseTable");
const searchInput = document.getElementById("searchInput");
const statusFilter = document.getElementById("statusFilter");
const historyMessage = document.getElementById("historyMessage");


// LOAD EXPENSES FROM SUPABASE

async function loadExpenses() {

    table.innerHTML = `
        <tr>
            <td colspan="6" style="text-align:center;">
                Loading expenses...
            </td>
        </tr>
    `;

    historyMessage.textContent = "";

    const { data, error } = await supabase
        .from("expenses")
        .select("*")
        .order("created_at", { ascending: false });

    if (error) {

        console.error("Error fetching expenses:", error);

        table.innerHTML = `
            <tr>
                <td colspan="6" style="text-align:center;">
                    Unable to load expenses.
                </td>
            </tr>
        `;

        historyMessage.textContent = error.message;
        return;
    }

    allExpenses = data || [];

    displayExpenses();
}


// DISPLAY EXPENSES

function displayExpenses() {

    const search = searchInput.value.trim().toLowerCase();
    const status = statusFilter.value;

    table.innerHTML = "";

    // Search and filter
    const filteredExpenses = allExpenses.filter(expense => {

        const employee = expense.employee_name || "Unknown";
        const title = expense.title || "";
        const category = expense.category || "";

        const matchesSearch =
            employee.toLowerCase().includes(search) ||
            title.toLowerCase().includes(search) ||
            category.toLowerCase().includes(search);

        const matchesStatus =
            status === "All" || expense.status === status;

        return matchesSearch && matchesStatus;
    });


    // No expenses found
    if (filteredExpenses.length === 0) {

        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 6;
        cell.style.textAlign = "center";
        cell.textContent = "No expenses found.";

        row.appendChild(cell);
        table.appendChild(row);

        return;
    }


    // Create table rows
    filteredExpenses.forEach(expense => {

        const row = document.createElement("tr");

        // Employee
        const employeeCell = document.createElement("td");
        employeeCell.textContent =
            expense.employee_name || "Unknown";

        // Expense title
        const titleCell = document.createElement("td");
        titleCell.textContent = expense.title || "-";

        // Category
        const categoryCell = document.createElement("td");
        categoryCell.textContent = expense.category || "-";

        // Amount
        const amountCell = document.createElement("td");

        amountCell.textContent =
            "₹" + Number(expense.amount).toLocaleString("en-IN", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            });

        // Expense date
        const dateCell = document.createElement("td");

        const expenseDate =
            expense.expense_date || expense.created_at;

        if (expenseDate) {

            const dateOnly = String(expenseDate).split("T")[0];
            const parts = dateOnly.split("-");

            dateCell.textContent =
                parts.length === 3
                    ? `${parts[2]}/${parts[1]}/${parts[0]}`
                    : "-";

        } else {
            dateCell.textContent = "-";
        }

        // Status
        const statusCell = document.createElement("td");
        const statusSpan = document.createElement("span");

        const currentStatus = expense.status || "Pending";

        statusSpan.className =
            "status " + currentStatus.toLowerCase();

        statusSpan.textContent = currentStatus;

        statusCell.appendChild(statusSpan);

        // Add cells to row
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


// SEARCH FUNCTIONALITY

searchInput.addEventListener("input", displayExpenses);


// STATUS FILTER

statusFilter.addEventListener("change", displayExpenses);


// REALTIME UPDATES

function enableRealtimeUpdates() {

    supabase
        .channel("team-expense-updates")
        .on(
            "postgres_changes",
            {
                event: "*",
                schema: "public",
                table: "expenses"
            },
            () => {

                console.log(
                    "Expense data changed. Refreshing history..."
                );

                loadExpenses();
            }
        )
        .subscribe(status => {

            console.log("Realtime status:", status);

            if (status === "CHANNEL_ERROR") {
                historyMessage.textContent =
                    "Live updates unavailable. Refresh the page to see changes.";
            }
        });
}


// START APPLICATION

loadExpenses();
enableRealtimeUpdates();
