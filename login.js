
import { supabase } from './supabase.js';

const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const message = document.getElementById('message');

// Employee registration
document.getElementById('signupBtn').addEventListener('click', async () => {
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value;

    if (!name || !email || !password) {
        message.textContent = "Please fill in all fields.";
        return;
    }

    const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
            data: {
                employee_name: name
            }
        }
    });

    if (error) {
        message.textContent = error.message;
        return;
    }

    if (!data.session) {
        message.textContent =
            "Account created! Please verify your email before logging in.";
    } else {
        message.textContent = "Account created successfully!";
        await redirectUser();
    }
});

// Employee / Admin login
document.getElementById('loginBtn').addEventListener('click', async () => {
    const email = emailInput.value.trim();
    const password = passwordInput.value;

    if (!email || !password) {
        message.textContent = "Enter email and password.";
        return;
    }

    const { error } = await supabase.auth.signInWithPassword({
        email,
        password
    });

    if (error) {
        message.textContent = error.message;
        return;
    }

    await redirectUser();
});

// Redirect according to database role
async function redirectUser() {
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        message.textContent = "Please log in again.";
        return;
    }

    const { data: profile, error } = await supabase
        .from('profiles')
        .select('employee_name, role')
        .eq('id', user.id)
        .single();

    if (error || !profile) {
        message.textContent = "Profile not found. Contact the administrator.";
        await supabase.auth.signOut();
        return;
    }

    if (profile.role === 'admin') {
        window.location.href = './approval.html';
    } else {
        window.location.href = './index.html';
    }
}
