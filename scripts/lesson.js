document.addEventListener("DOMContentLoaded", () => {
    // Auth check
    const currentUser = localStorage.getItem("currentUser");
    if (!currentUser) {
        window.location.href = "login.html";
        return;
    }

    const urlParams = new URLSearchParams(window.location.search);
    const courseId = parseInt(urlParams.get("courseId"));
    const lessonId = parseInt(urlParams.get("lessonId"));

    // on unexpected error
    if (!courseId || !lessonId) {
        window.location.href = "profile.html";
        return;
    }

    fetch("../data/courses.json")
        .then(res => res.json())
        .then(courses => {
            const course = courses.find(c => c.id === courseId);
            if (!course) return window.location.href = "profile.html";

            const lessonIndex = course.lessons.findIndex(l => l.id === lessonId);
            if (lessonIndex === -1) return window.location.href = "profile.html";

            const lesson = course.lessons[lessonIndex];

            // Populate UI
            document.getElementById("course-title").textContent = course.title;
            document.getElementById("lesson-title").textContent = lesson.title;

            const videoElement = document.getElementById("lesson-video");
            videoElement.poster = course.image;
            const sourceElement = document.getElementById("lesson-video-source");
            sourceElement.src = lesson.videoUrl || "https://www.w3schools.com/html/mov_bbb.mp4";
            videoElement.load();

            document.getElementById("lesson-text").innerHTML = lesson.content;

            // Nav Buttons
            const prevBtn = document.getElementById("prev-btn");
            const nextActionContainer = document.getElementById("next-action-container");

            if (lessonIndex > 0) {
                prevBtn.disabled = false;
                prevBtn.onclick = () => window.location.href = `lesson.html?courseId=${course.id}&lessonId=${course.lessons[lessonIndex - 1].id}`;
            }

            if (lessonIndex < course.lessons.length - 1) {
                const nextBtn = document.getElementById("next-btn");
                nextBtn.onclick = () => window.location.href = `lesson.html?courseId=${course.id}&lessonId=${course.lessons[lessonIndex + 1].id}`;
            } else {
                nextActionContainer.innerHTML = `
                    <div class="text-end text-center text-md-end">
                        <p class="text-success fw-bold mb-2"><i class="fa-solid fa-trophy me-2"></i>Congratulations! You finished the lessons.</p>
                        <a href="quiz.html?courseId=${course.id}" class="btn btn-success px-4 py-2">Go to Quiz<i class="fa-solid fa-arrow-right ms-2"></i></a>
                    </div>
                `;
            }
        })
        .catch(err => console.error("Error loading lesson:", err));
});
