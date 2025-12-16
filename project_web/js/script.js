function validateLoginForm() {
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const errorMessage = document.getElementById('client-error');

    if (usernameInput.value.trim() === "") {
        errorMessage.textContent = "Username is required.";
        usernameInput.focus();
        return false;
    }

    if (passwordInput.value.trim() === "") {
        errorMessage.textContent = "Password is required.";
        passwordInput.focus();
        return false;
    }

    errorMessage.textContent = ""; // Clear error
    return true;
}
