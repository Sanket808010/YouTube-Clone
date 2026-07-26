// ======================================
// Authentication Helper
// ======================================

// Get JWT Token
function getToken() {

    return localStorage.getItem("token");

}

// Get Logged In User
function getUser() {

    const user = localStorage.getItem("user");

    return user ? JSON.parse(user) : null;

}

// Check Login
function isLoggedIn() {

    return getToken() !== null;

}

// Protect Page
function requireLogin() {

    if (!isLoggedIn()) {

        alert("Please login first.");

        window.location.href = "login.html";

    }

}

// Logout
function logout() {

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    alert("Logged out successfully.");

    window.location.href = "login.html";

}

// Show User Name
function showUserName(elementId) {

    const user = getUser();

    if (user) {

        const element = document.getElementById(elementId);

        if (element) {

            element.innerText = user.name;

        }

    }

}