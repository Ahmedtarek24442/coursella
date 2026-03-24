document.addEventListener("DOMContentLoaded", function () {
  // Navigation scroll effect
  const navbar = document.getElementById("main-nav");
  if (navbar) {
    window.addEventListener("scroll", function () {
      if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
      } else {
        navbar.classList.remove("scrolled");
      }
    });
  }

  let courses = JSON.parse(localStorage.getItem("coursesDB")); 
  let usersDB = JSON.parse(localStorage.getItem("usersDB"));
  let currentUser = usersDB.find(u => u.username === localStorage.getItem("currentUser"));
  let myCourses = currentUser.courses;
  let selectedCourse = null;

  // Initialize Bootstrap Modal
  const paymentModalElement = document.getElementById('paymentModal');
  const paymentModal = new bootstrap.Modal(paymentModalElement);

  const paymentModalTitle = document.getElementById('paymentModalTitle');
  const paymentModalPrice = document.getElementById('paymentModalPrice');
  const verifyPaymentBtn = document.getElementById('verify-payment-btn');

  // Load and render courses on page load
  fetch('../data/courses.json')
    .then(response => response.json())
    .then(data => {
      // Store globally for application use
      if (!localStorage.getItem("coursesDB"))
        localStorage.setItem("coursesDB", JSON.stringify(data));

      renderCourses();
    })
    .catch(error => console.error('Error fetching courses:', error));

  function renderCourses() {

    courses.forEach(course => {
      // Check if user already owns it
      const isOwned = myCourses.includes(course.id);

      const courseCard = `
        <div class="col">
          <div class="card h-100 border-0 shadow-sm course-card">
            <img src="${course.image}" class="card-img-top rounded-top-3 object-fit-cover" alt="${course.title}" style="height: 200px; width: 100%;">
            <div class="card-body d-flex flex-column">
              <h5 class="card-title text-center fw-bold mt-2">${course.title}</h5>
              <p class="card-text text-muted text-center small mb-4">
                ${course.description}
              </p>
              <div class="mt-auto">
              ${localStorage.currentUser === "admin" ? 
              `<a href="dashboard.html#courses" class="btn btn-primary d-block">
                Show in Dashboard
               </a>`
              :
                  `<button 
                    class="btn ${isOwned ? 'btn-secondary opacity-75' : 'btn-outline-primary'} w-100 fw-medium add-course-btn" 
                    data-id="${course.id}"
                    ${isOwned ? 'disabled' : ''}
                  >
                    ${isOwned ? 'Enrolled' : 'Enroll'}
                  </button>`
              }
              </div>
            </div>
          </div>
        </div>
      `;

      let categoryContainer = document.getElementById(`${course.category}-courses-container`);

      if (categoryContainer) {
        categoryContainer.innerHTML += courseCard;

      } else {
        let newSection = `
          <section class="py-5 bg-white ">
            <div class="container px-4">
                <h2 class="mb-4 fw-bold text-main text-center">${course.category}</h2>
                <div class="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4 justify-content-center" id="${course.category}-courses-container">
                    ${courseCard}
                </div>
            </div>
          </section>
        `;
        document.getElementById("courses-categories").innerHTML += newSection;
      }
    });

    // Attach event listeners to all newly rendered "Enroll" buttons
    document.querySelectorAll('.add-course-btn:not(:disabled)').forEach(btn => {
      btn.addEventListener('click', function () {
        const courseId = parseInt(this.getAttribute('data-id'));
        selectedCourse = courses.find(c => c.id === courseId);

        if (selectedCourse) {
          paymentModalTitle.textContent = selectedCourse.title;
          paymentModalPrice.textContent = selectedCourse.price;
          // Open Modal
          paymentModal.show();
        }
      });
    });
  }

  // Handle Verify Payment Click
  verifyPaymentBtn.addEventListener('click', function () {
    if (selectedCourse) {
      if (!myCourses.includes(selectedCourse.id)) {
        // Push the new ID into our local state
        myCourses.push(selectedCourse.id);
        currentUser.courses = myCourses;

        // Save to LocalStorage
        localStorage.setItem("usersDB", JSON.stringify(usersDB));

        // Hide modal
        paymentModal.hide();

        // Wait briefly for modal animation, then alert and rerender
        setTimeout(() => {
          alert("Course Enrolled successfully!");
          renderCourses(); // Re-render logic dynamically handles changing button to 'Enrolled' component
        }, 300);
      }
    }
        window.location.reload()
  });

});