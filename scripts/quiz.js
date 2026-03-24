document.addEventListener("DOMContentLoaded", () => {
    const currentUser = localStorage.getItem("currentUser");
    if (!currentUser) {
        window.location.href = "login.html";
        return;
    }

    const urlParams = new URLSearchParams(window.location.search);
    const courseId = parseInt(urlParams.get("courseId"));

    if (!courseId) {
        window.location.href = "myCourses.html";
        return;
    }

    let quizData = null;

    fetch("../data/courses.json")
        .then(res => res.json())
        .then(courses => {
            const course = courses.find(c => c.id === courseId);
            if (!course || !course.quiz) {
                alert("Quiz not found for this course.");
                window.location.href = "myCourses.html";
                return;
            }

            document.getElementById("quiz-course-title").textContent = course.title;
            quizData = course.quiz.questions;
            renderQuestions(quizData);
        })
        .catch(err => console.error("Error loading quiz:", err));

    function renderQuestions(questions) {
        const container = document.getElementById("questions-container");
        let html = '';

        questions.forEach((q, index) => {
            html += `
                <div class="question-card">
                    <h5 class="mb-3 text-dark">${index + 1}. ${q.question}</h5>
                    <div class="d-flex flex-column gap-2">
            `;
            q.options.forEach((opt, optIndex) => {
                html += `
                    <div class="form-check p-0">
                        <input class="form-check-input d-none" type="radio" name="q${index}" id="q${index}opt${optIndex}" value="${optIndex}" required>
                        <label class="form-check-label option-label" for="q${index}opt${optIndex}">
                            ${opt}
                        </label>
                    </div>
                `;
            });
            html += `
                    </div>
                </div>
            `;
        });

        container.innerHTML = html;
    }

    document.getElementById("quiz-form").addEventListener("submit", (e) => {
        e.preventDefault();

        // Disable submit button globally to prevent double-click
        e.target.querySelector("button[type='submit']").disabled = true;

        const formData = new FormData(e.target);
        let score = 0;

        quizData.forEach((q, index) => {
            const selected = parseInt(formData.get(`q${index}`));
            if (selected === q.answer) {
                score++;
            }
        });

        const percentage = Math.round((score / quizData.length) * 100);
        showResultAndRedirect(percentage, courseId);
    });

    function showResultAndRedirect(percentage, courseId) {
        // Show Grade
        const alertBox = document.getElementById("result-alert");
        const resultText = document.getElementById("result-text");

        if (percentage >= 50) {
            alertBox.classList.add("alert-success");
            resultText.innerHTML = `<i class="fa-solid fa-circle-check me-2"></i>Passed! Grade: ${percentage}%`;
        } else {
            alertBox.classList.add("alert-danger");
            resultText.innerHTML = `<i class="fa-solid fa-circle-xmark me-2"></i>Failed! Grade: ${percentage}%`;
        }

        alertBox.style.display = "block";

        // Mark course as completed in localStorage
        const usersDB = JSON.parse(localStorage.getItem("usersDB")) || [];
        const userIndex = usersDB.findIndex(u => u.username === currentUser);

        if (userIndex !== -1) {
            if (!usersDB[userIndex].completedCourses) {
                usersDB[userIndex].completedCourses = [];
            }
            if (!usersDB[userIndex].completedCourses.includes(courseId)) {
                usersDB[userIndex].completedCourses.push(courseId);
                localStorage.setItem("usersDB", JSON.stringify(usersDB));
            }
        }

        // Countdown and redirect
        let seconds = 5;
        const countdownEl = document.getElementById("countdown");
        const interval = setInterval(() => {
            seconds--;
            countdownEl.textContent = seconds;
            if (seconds <= 0) {
                clearInterval(interval);
                window.location.href = "profile.html";
            }
        }, 1000);
    }
});
