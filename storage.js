
const STORAGE_KEY = "expenses";

// Get all saved expenses
function getExpenses() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch (error) {
        console.error("Error loading expenses:", error);
        return [];
    }
}

// Save expenses in LocalStorage
function saveExpenses(expenses) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
}

// Add a new expense
function addExpense(expense) {
    const expenses = getExpenses();

    const newExpense = {
        ...expense,
        id: Date.now(),
        status: "Pending"
    };

    expenses.push(newExpense);
    saveExpenses(expenses);

    return newExpense;
}

// Update expense status
function updateExpenseStatus(id, status) {
    const expenses = getExpenses();

    const updatedExpenses = expenses.map(expense => {
        if (String(expense.id) === String(id)) {
            return {
                ...expense,
                status: status
            };
        }

        return expense;
    });

    saveExpenses(updatedExpenses);
}

// Delete an expense
function deleteExpense(id) {
    const expenses = getExpenses();

    const updatedExpenses = expenses.filter(
        expense => String(expense.id) !== String(id)
    );

    saveExpenses(updatedExpenses);
}
