// Get users from json file and store them in local storage
let usersRequest = new XMLHttpRequest()
usersRequest.open("GET", "./data/users.json");
usersRequest.send();

usersRequest.onreadystatechange = function() {
    if (usersRequest.readyState === 4) {
        if (usersRequest.status === 200) {
            if (!localStorage.getItem("usersDB")) {
                let usersDB = JSON.parse(usersRequest.response);
                localStorage.setItem("usersDB", JSON.stringify(usersDB));
            }
        } else {
            console.error("Can't get data!");
        }
    }
}

// clear active session variables from storage at first
localStorage.removeItem("username");
sessionStorage.clear();


// check if it is empty field or not
function validateField(input) {
    const errorEl = document.getElementById(input.id + "-error");
    if (input.value.trim() === "") {
        input.style.borderColor = "#dc3545";
        if (errorEl) errorEl.style.display = "block";
        return false;
    } else {
        input.style.borderColor = "";
        if (errorEl) errorEl.style.display = "none";
        return true;
    }
}

// submit button function
const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", async function (e) {
    e.preventDefault();
    // get user and password inputs
    const usernameInput = document.getElementById("username");
    const passwordInput = document.getElementById("password");

    // validate user and password inputs using the function validateField()
    const validUsername = validateField(usernameInput);
    const validPassword = validateField(passwordInput);

    // if username or password is invalid, don't continue in this function 
    if (!validUsername || !validPassword) return;

    const credentialsError = document.getElementById("credentials-error");

    const isMatch = await validateUser(usernameInput.value.trim(), passwordInput.value.trim());
    if (!isMatch) {
        credentialsError.style.display = "block";
        return;
    }
    credentialsError.style.display = "none";

    // if remember me is checked, store the username in localStorage, otherwise store it in sessionStorage 
    const rememberMe = document.getElementById("rememberMe").checked;
    const storage = rememberMe ? localStorage : sessionStorage;

    // Clear the other storage so credentials are only kept in one place
    const otherStorage = rememberMe ? sessionStorage : localStorage;
    otherStorage.removeItem("username");
    localStorage.setItem("currentUser", usernameInput.value.trim());

    // Navigate to home page
    let users = JSON.parse(localStorage.getItem("usersDB"));
    let currentUser = users.find(u => u.username === usernameInput.value.trim());

    if (currentUser.role === "admin") {
        window.location.href = "pages/dashboard.html"
    } else {
        window.location.href = "pages/home.html";
    }
    
});

// redirect to register page
function goToRegister() {
    window.location.href = "pages/register.html";
}

// function to validate user and password is correct or not
async function validateUser(usernameInput, passwordInput) {
    try {
        let data = [];
        // Read users from our mock localStorage database exclusively
        const storedUsers = localStorage.getItem("usersDB");
        if (storedUsers) {
            data = JSON.parse(storedUsers);
        } else {
            console.error('No users found in local storage. Please register a user first.');
            return false;
        }

        const user = data.find(u => u.username === usernameInput && u.password === passwordInput);
        return !!user; // true if found, false if not
    } catch (error) {
        console.error('Error fetching data:', error);
        return false;
    }
}