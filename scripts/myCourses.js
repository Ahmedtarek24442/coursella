document.addEventListener("DOMContentLoaded", function () {
  const currentU = localStorage.getItem("currentUser")
  if (!currentU) window.location.href = "../index.html"
  // Set User Info
  const currentUser = JSON.parse(localStorage.getItem("usersDB")).find(u => u.username === localStorage.getItem("currentUser"));

  const userImage = document.getElementById("user-image");

  userImage.src = `../assets/${currentUser.gender}.png`;
  userImage.alt = currentUser.username;

  const userName = document.getElementById("username");
  userName.textContent = currentUser.username;

  const userEmail = document.getElementById("user-email");
  if (userEmail) userEmail.innerHTML = `<i class="fa-solid fa-envelope me-2"></i>${currentUser.email}`;

  const userCoursesCount = document.getElementById("user-courses-count");
  if (userCoursesCount) {
    const completedCount = currentUser.completedCourses ? currentUser.completedCourses.length : 0;
    userCoursesCount.innerHTML = `<span class="me-3"><i class="fa-solid fa-book-open me-2"></i>Enrolled: ${currentUser.courses.length}</span> <span><i class="fa-solid fa-graduation-cap me-2 text-success"></i>Completed: ${completedCount}</span>`;
  }

  // Retrieve enrolled courses from LocalStorage
  const storedCourseIds = currentUser.courses;
  const myCoursesContainer = document.getElementById("my-courses-container");

  if (storedCourseIds.length === 0) {
    // Render Empty State
    myCoursesContainer.innerHTML = `
      <div class="empty-state-box">
        <p class="text-muted mb-4 fs-5">
          You haven't enrolled in any courses yet.
        </p>
        <p class="text-muted small mb-0">
          Visit the <a href="courses.html" class="text-primary text-decoration-none">Courses page</a> to browse and enroll in courses.
        </p>
      </div>
    `;
    return;
  }
  // Fetch full courses data to match with IDs
  fetch('../data/courses.json')
    .then(response => response.json())
    .then(allCourses => {
      // Filter the courses based on user's enrolled IDs
      const enrolledCourses = allCourses.filter(course => storedCourseIds.includes(course.id));
      renderAccordion(enrolledCourses);
    })
    .catch(error => console.error('Error fetching lessons data:', error));




  function renderAccordion(courses) {
    let accordionHTML = `<div class="accordion accordion-flush" id="coursesAccordion">`;
    console.log(courses[0].lessons)

    courses.forEach((course) => {
      const isFirst = courses.indexOf(course) === 0;

      let lessonsHTML = '';
        course.lessons.forEach(lesson => {
          lessonsHTML += `
            <div class="lesson-item" onclick="window.location.href='lesson.html?courseId=${course.id}&lessonId=${lesson.id}'">
              <video width="10%" poster="${course.image}">
                <source src="${lesson.videoUrl || 'https://www.w3schools.com/html/mov_bbb.mp4'}" type="video/mp4">
              </video>
              <div class="flex-grow-1">
                <h5 class="mb-2 fw-bold text-dark fs-6">${lesson.title}</h5>
                <p class="text-muted small mb-0">${lesson.description}</p>
              </div>
            </div>
          `;
        });
        
      

      const isCompleted = currentUser.completedCourses && currentUser.completedCourses.includes(course.id);
      const progressBadge = isCompleted ? '<span class="badge bg-success ms-auto">Completed</span>' : '<span class="badge bg-warning text-dark ms-auto">In Progress</span>';

      accordionHTML += `
        <div class="accordion-item">
          <h2 class="accordion-header" id="heading${course.id}">
            <button class="accordion-button ${isFirst ? '' : 'collapsed'} d-flex align-items-center gap-3" type="button" data-bs-toggle="collapse" data-bs-target="#collapse${course.id}" aria-expanded="${isFirst}" aria-controls="collapse${course.id}">
              <img src="${course.image}" alt="${course.title}">
              <span class="fs-5 flex-grow-1">${course.title}</span>
              ${progressBadge}
            </button>
          </h2>
          <div id="collapse${course.id}" class="accordion-collapse collapse ${isFirst ? 'show' : ''}" aria-labelledby="heading${course.id}" data-bs-parent="#coursesAccordion">
            <div class="accordion-body pt-3 pb-4">
              <div class="d-flex flex-column gap-3">
                ${lessonsHTML}
              </div>
            </div>
          </div>
        </div>
      `;
    });

    accordionHTML += `</div>`;
    myCoursesContainer.innerHTML = accordionHTML;
  }
});
