
document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;
    const selectedRole = document.getElementById("role").value;

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const validUser = users.find(user =>
        user.username === username &&
        user.password === password &&
        user.role === selectedRole
    );

    if (validUser) {
        sessionStorage.setItem("role", validUser.role);
        sessionStorage.setItem("username", validUser.username);

        if (validUser.role === "manager") {
            window.location.href = "manager.html";
        } else {
            window.location.href = "index.html";
        }
    } else {
        document.getElementById("message").textContent =
            "Invalid username or password!";
    }
});
