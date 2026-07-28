// ==========================================
// APSC LOGIN PORTAL
// login.js
// ==========================================

// Demo Credentials
const DEMO_USERNAME = "admin";
const DEMO_PASSWORD = "admin123";

// ----------------------------
// Load Remembered Username
// ----------------------------

window.onload = function () {

    const savedUser = localStorage.getItem("rememberUser");

    if (savedUser) {
        document.getElementById("username").value = savedUser;
        document.getElementById("remember").checked = true;
    }

};

// ----------------------------
// Show / Hide Password
// ----------------------------

document
.getElementById("togglePassword")
.addEventListener("click", function () {

    const password = document.getElementById("password");

    const icon = this.querySelector("i");

    if (password.type === "password") {

        password.type = "text";

        icon.classList.remove("fa-eye");
        icon.classList.add("fa-eye-slash");

    } else {

        password.type = "password";

        icon.classList.remove("fa-eye-slash");
        icon.classList.add("fa-eye");

    }

});

// ----------------------------
// Login
// ----------------------------

document
.getElementById("loginBtn")
.addEventListener("click", login);

document
.getElementById("password")
.addEventListener("keypress", function (e) {

    if (e.key === "Enter") {
        login();
    }

});

function login() {

    const username =
        document.getElementById("username").value.trim();

    const password =
        document.getElementById("password").value.trim();

    const error =
        document.getElementById("loginError");

    if (
        username === DEMO_USERNAME &&
        password === DEMO_PASSWORD
    ) {

        sessionStorage.setItem("isLoggedIn", "true");

        sessionStorage.setItem("username", username);

        if (document.getElementById("remember").checked) {

            localStorage.setItem(
                "rememberUser",
                username
            );

        } else {

            localStorage.removeItem("rememberUser");

        }

        window.location.href = "index.html";

    } else {

        error.classList.remove("d-none");

    }

}
// Prevent returning to dashboard using browser Back button
history.pushState(null, null, location.href);

window.onpopstate = function () {

    history.go(1);

};