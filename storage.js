
const STORAGE_KEY = "expenses";

// Get all expenses
function getExpenses() {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

// Save all expenses
function saveExpenses(expenses) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
}

// Add a new expense
function addExpense(expense) {
    const expenses = getExpenses();

    expense.id = Date.now();
    expense.status = "Pending";

    expenses.push(expense);
    saveExpenses(expenses);
}

// Update expense status
function updateExpenseStatus(id, status) {
    const expenses = getExpenses();

    const updatedExpenses = expenses.map(expense => {
        if (expense.id === id) {
            return { ...expense, status: status };
        }
        return expense;
    });

    saveExpenses(updatedExpenses);
}
