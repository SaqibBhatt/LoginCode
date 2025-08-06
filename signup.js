document.getElementById("signupForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const firstName = document.getElementById("firstName").value.trim();
    const lastName = document.getElementById("lastName").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const contact = document.getElementById("contact").value.trim();
    const gender = document.getElementById("gender").value;

    if (!firstName || !lastName || !email || !password || !contact || !gender) {
        alert("Please fill in all fields.");
        return;
    }

    const userId = Date.now();

    const user = {
        id: userId,
        firstName,
        lastName,
        email,
        password,
        contact,
        gender
    };

    let users = JSON.parse(localStorage.getItem("users")) || [];
    const emailExists = users.some(u => u.email === email);

    if (emailExists) {
        alert("Email already registered.");
        return;
    }

    users.push(user);
    localStorage.setItem("users", JSON.stringify(users));

    alert("Signup successful!");
    window.location.href = "login.html";
});
