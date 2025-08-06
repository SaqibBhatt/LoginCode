document.getElementById('login-form').addEventListener('submit', function (e) {
    e.preventDefault();

    const emailInput = document.getElementById('email').value.trim().toLowerCase();
    const passwordInput = document.getElementById('password').value.trim();

    if (!emailInput || !passwordInput) {
        alert("Please fill in both email and password.");
        return;
    }

    const storedData = localStorage.getItem('userData');

    if (storedData) {
        const userData = JSON.parse(storedData);

        if (
            userData.email.toLowerCase() === emailInput &&
            userData.password === passwordInput
        ) {
            alert("Login successful!");
            window.location.href = "note.html";
        } else {
            alert("Incorrect email or password.");
        }
    } else {
        alert("No user found. Please register first.");
    }
});
