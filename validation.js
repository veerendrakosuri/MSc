function validateSignup(formType) {
    const password = document.getElementById("password").value;
    const confirm = document.getElementById("confirm").value;

    if (password.length < 6) {
        alert("Password must be at least 6 characters");
        return false;
    }

    if (password !== confirm) {
        alert("Passwords do not match");
        return false;
    }

    if (formType === "mentor") {
        const years = document.getElementById("experience").value;
        if (years <= 0) {
            alert("Experience must be greater than 0");
            return false;
        }
    }

    return true;
}

function validateLogin() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if (!email || !password) {
        alert("All fields are required");
        return false;
    }
    return true;
}
