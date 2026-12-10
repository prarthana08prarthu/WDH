
import { supabase } from './supabase.js';

// Get form elements
const form = document.getElementById('expenseForm');
const employeeName = document.getElementById('employeeName');
const expenseTitle = document.getElementById('expenseTitle');
const category = document.getElementById('category');
const amount = document.getElementById('amount');
const date = document.getElementById('date');
const description = document.getElementById('description');
const submitButton = form?.querySelector('button[type="submit"]');
const toast = document.getElementById('toast');

// Check whether all required elements exist
if (
    !form || !employeeName || !expenseTitle ||
    !category || !amount || !date ||
    !description || !submitButton || !toast
) {
    throw new Error(
        'Required form elements are missing. Check submit.html.'
    );
}

// Get today's local date
function getLocalDateString() {
    const now = new Date();
    const local = new Date(
        now.getTime() - now.getTimezoneOffset() * 60000
    );

    return local.toISOString().slice(0, 10);
}

const today = getLocalDateString();

date.max = today;
date.value = today;

// -----------------------------
// LIVE PREVIEW
// -----------------------------

function updatePreview() {

    document.getElementById('previewName').textContent =
        employeeName.value.trim() || 'Your name';

    document.getElementById('previewTitle').textContent =
        expenseTitle.value.trim() || 'Not entered yet';

    document.getElementById('previewCategory').textContent =
        category.value || 'Not selected';

    const enteredAmount = Number(amount.value);

    document.getElementById('previewAmount').textContent =
        '₹' + (
            Number.isFinite(enteredAmount) && enteredAmount > 0
                ? enteredAmount.toLocaleString('en-IN', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                })
                : '0.00'
        );

    document.getElementById('previewDate').textContent =
        date.value
            ? new Date(date.value + 'T00:00:00')
                .toLocaleDateString('en-IN')
            : 'Not selected';

    const categoryIcons = {
        Travel: '🚕',
        Food: '🍔',
        Accommodation: '🏨',
        'Office Supplies': '📦',
        Entertainment: '🎟️',
        Other: '📋'
    };

    document.getElementById('previewCategoryIcon').textContent =
        categoryIcons[category.value] || '📁';

    document.getElementById('charCount').textContent =
        description.value.length;
}

// Update preview whenever fields change
[
    employeeName,
    expenseTitle,
    category,
    amount,
    date,
    description
].forEach((field) => {
    field.addEventListener('input', updatePreview);
    field.addEventListener('change', updatePreview);
});

// -----------------------------
// FORM VALIDATION
// -----------------------------

function clearErrors() {
    document.querySelectorAll('.field-error').forEach((element) => {
        element.textContent = '';
    });
}

function showError(id, message) {
    const element = document.getElementById(id);

    if (element) {
        element.textContent = message;
    }
}

function validateForm() {

    clearErrors();

    let valid = true;

    if (employeeName.value.trim().length < 2) {
        showError(
            'employeeError',
            'Enter a valid employee name.'
        );

        valid = false;
    }

    if (!expenseTitle.value.trim()) {
        showError(
            'titleError',
            'Expense title is required.'
        );

        valid = false;
    }

    if (!category.value) {
        showError(
            'categoryError',
            'Please select a category.'
        );

        valid = false;
    }

    const numericAmount = Number(amount.value);

    if (
        !amount.value ||
        !Number.isFinite(numericAmount) ||
        numericAmount <= 0
    ) {
        showError(
            'amountError',
            'Enter an amount greater than zero.'
        );

        valid = false;
    }

    if (!date.value) {
        showError(
            'dateError',
            'Please select an expense date.'
        );

        valid = false;

    } else if (date.value > today) {
        showError(
            'dateError',
            'Future dates are not allowed.'
        );

        valid = false;
    }

    if (!description.value.trim()) {
        showError(
            'descriptionError',
            'Please enter an expense description.'
        );

        valid = false;
    }

    if (!valid) {
        const firstError = document.querySelector(
            '.field-error:not(:empty)'
        );

        firstError?.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        });
    }

    return valid;
}

// -----------------------------
// SUCCESS MESSAGE
// -----------------------------

function showToast(message) {

    toast.textContent = '✓ ' + message;

    toast.classList.add('show');

    window.setTimeout(() => {
        toast.classList.remove('show');
    }, 3500);
}

// -----------------------------
// SUBMIT EXPENSE TO SUPABASE
// -----------------------------

form.addEventListener('submit', async (event) => {

    event.preventDefault();

    // Validate form
    if (!validateForm()) {
        return;
    }

    // Prepare expense information
    const expenseData = {
<<<<<<< Updated upstream
    employee: employeeName.value.trim(),
    title: expenseTitle.value.trim(),
    category: category.value,
    amount: Number(amount.value),
    date: date.value,
    description: description.value.trim()
};

addExpense(expenseData);
    console.log("Expense Details:", expenseData);
=======
        employee_name: employeeName.value.trim(),
        title: expenseTitle.value.trim(),
        category: category.value,
        amount: Number(amount.value),
        expense_date: date.value,
        description: description.value.trim(),
        status: 'Pending'
    };

    submitButton.disabled = true;
>>>>>>> Stashed changes

    const originalButtonText = submitButton.textContent;

    submitButton.textContent = 'Submitting...';

    try {

        // Insert expense into Supabase
        const { data, error } = await supabase
            .from('expenses')
            .insert([expenseData])
            .select();

        if (error) {
            throw error;
        }

        if (!data || data.length === 0) {
            throw new Error(
                'The database did not return the saved expense.'
            );
        }

        console.log(
            'Expense successfully saved:',
            data[0]
        );

        // Show success message
        showToast('Expense submitted successfully!');

        // Reset form
        form.reset();

        // Set today's date again
        date.value = today;

        clearErrors();

        updatePreview();

    } catch (error) {

        console.error(
            'Supabase expense submission failed:',
            error
        );

        alert(
            'Unable to submit expense.\n\n' +
            (error.message || 'Unknown error')
        );

    } finally {

        submitButton.disabled = false;

        submitButton.textContent = originalButtonText;
    }
});

// Initial preview
updatePreview();

console.log('Expense submission system loaded successfully.');
