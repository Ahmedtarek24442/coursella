// clear local and session storage at first
localStorage.removeItem("username");
sessionStorage.clear();


// get inputs
const usernameInput = document.getElementById("username");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const repeatPasswordInput = document.getElementById("repeatPassword");
const genderSelect = document.getElementById("gender");

// Regex patterns
const regexPatterns = {
    username: /^[a-zA-Z0-9_]{3,20}$/, // 3-20 chars, letters, numbers, underscores
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, // basic email format
    password: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&]{8,}$/ // min 8 chars, at least 1 letter and 1 number
};

// Generic validation function taking regex and custom error messages
function validateField(input, regex, emptyMsg, invalidMsg) {
    const errorEl = document.getElementById(input.id + "-error");
    const val = input.value.trim();

    if (val === "") {
        input.style.borderColor = "#dc3545";
        if (errorEl) {
            errorEl.textContent = emptyMsg;
            errorEl.style.display = "block";
        }
        return false;
    } else if (regex && !regex.test(val)) {
        input.style.borderColor = "#dc3545";
        if (errorEl) {
            errorEl.textContent = invalidMsg;
            errorEl.style.display = "block";
        }
        return false;
    } else {
        input.style.borderColor = "";
        if (errorEl) {
            errorEl.style.display = "none";
        }
        return true;
    }
}

// read the users data to determine the next ID
function fetchUsers() {
    const storedUsers = localStorage.getItem("usersDB");
    if (storedUsers) {
        return JSON.parse(storedUsers);
    }
    return [];
}

// submit button function
const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    // validate inputs
    const validUsername = validateField(
        usernameInput,
        regexPatterns.username,
        "This field is required",
        "Username must be 3-20 characters (letters, numbers, or underscores Only)"
    );

    const validEmail = validateField(
        emailInput,
        regexPatterns.email,
        "This field is required",
        "Please enter a valid email address"
    );

    const validPassword = validateField(
        passwordInput,
        regexPatterns.password,
        "This field is required",
        "Password must be at least 8 characters, containing at least 1 letter and 1 number"
    );

    const validRepeatPassword = validateField(
        repeatPasswordInput,
        null,
        "This field is required",
        ""
    );

    if (!validUsername || !validEmail || !validPassword || !validRepeatPassword) return;

    const newUsername = usernameInput.value.trim();
    const newEmail = emailInput.value.trim();
    const newPassword = passwordInput.value.trim();
    const newRepeatPassword = repeatPasswordInput.value.trim();
    const gender = genderSelect.value;

    // check if repeat password matches
    const repeatErrorEl = document.getElementById("repeatPassword-error");
    if (newPassword !== newRepeatPassword) {
        repeatPasswordInput.style.borderColor = "#dc3545";
        if (repeatErrorEl) {
            repeatErrorEl.textContent = "Passwords do not match";
            repeatErrorEl.style.display = "block";
        }
        return;
    } else if (validRepeatPassword) {
        repeatPasswordInput.style.borderColor = "";
        if (repeatErrorEl) {
            repeatErrorEl.style.display = "none";
        }
    }

    // get current users to add the new user
    const users = fetchUsers();

    // check if username already exists
    const userExists = users.some(u => u.username === newUsername);
    if (userExists) {
        alert("Username already exists. Please choose a different one.");
        return;
    }

    // check if email is already exists
    const emailExists = users.some(u => u.email === newEmail);
    if (emailExists) {
        alert("Email already exists. Please choose a different one.");
        return;
    }

    // create new user object
    const newUser = {
        id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1,
        username: newUsername,
        password: newPassword,
        email: newEmail,
        gender: gender,
        courses: []
    };
    users.push(newUser);

    localStorage.setItem("usersDB", JSON.stringify(users));
    console.log("New user registered successfully:", newUser);

    // Handle "Remember me" session vs local storage for active login
    const rememberMe = document.getElementById("rememberMe").checked;
    const storage = rememberMe ? localStorage : sessionStorage;

    storage.setItem("username", newUsername);

    // Navigate back to the home page (assuming it's at the root directory)
    localStorage.setItem("currentUser", newUsername)
    window.location.href = "../pages/home.html";
});

// redirect to login page
function goToLogin() {
    window.location.href = "../index.html";
}


// show error onblur if invalid input
usernameInput.addEventListener("blur", () => {
    validateField(usernameInput, regexPatterns.username, "This field is required", "Username must be 3-20 characters (letters, numbers, or underscores Only)");
});

emailInput.addEventListener("blur", () => {
    validateField(emailInput, regexPatterns.email, "This field is required", "Please enter a valid email address");
});

passwordInput.addEventListener("blur", () => {
    validateField(passwordInput, regexPatterns.password, "This field is required", "Password must be at least 8 characters, containing at least 1 letter and 1 number");
});

repeatPasswordInput.addEventListener("blur", () => {
    validateField(repeatPasswordInput, null, "This field is required", "");
});

