  // Button interactions
  const viewCoursesBtn = document.getElementById("view-courses-btn");
  if (viewCoursesBtn) {
    viewCoursesBtn.addEventListener("click", function () {
      // Assuming courses page is named courses.html within the same folder
      window.location.href = "courses.html";
    });
  }

  const aboutUsBtn = document.getElementById("about-us-btn");
  if (aboutUsBtn) {
    aboutUsBtn.addEventListener("click", function () {
      // Smooth scroll to `#about` section
      const aboutSection = document.getElementById("about");
      if (aboutSection) {
        aboutSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  }

  // Footer brand button redirection
  const footerBrandBtn = document.getElementById("footer-brand-btn");
  if (footerBrandBtn) {
    footerBrandBtn.addEventListener("click", function () {
      // Navigate to home page
      window.location.href = "home.html";
    });
  }
