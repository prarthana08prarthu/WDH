
document.getElementById("registerForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;
    const role = document.getElementById("role").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    const existingUser = users.find(user => user.username === username);

    if (existingUser) {
        document.getElementById("message").textContent =
            "Username already exists!";
        return;
    }

    users.push({
        name: name,
        username: username,
        password: password,
        role: role
    });

    localStorage.setItem("users", JSON.stringify(users));

    alert("Account created successfully! Please login.");

    window.location.href = "login.html";
});
