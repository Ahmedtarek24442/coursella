document.write(`
  <nav id="main-nav" class="navbar navbar-expand-lg navbar-light bg-white fixed-top transition-nav">
    <div class="container">
      <a class="navbar-brand fw-bold text-primary fs-4" href="home.html"><img src="../assets/logo.jpeg" alt="Coursella" width="200" height="50" style="object-fit: contain;"></a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarContent"
        aria-controls="navbarContent" aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navbarContent">
        <ul class="navbar-nav ms-auto mb-2 mb-lg-0 fw-medium">
          ${localStorage.currentUser === "admin" ?  
          `<li class="nav-item">
            <a class="nav-link" href="dashboard.html">Dashboard</a>
          </li>` : ""
          }
          <li class="nav-item">
            <a class="nav-link" href="home.html">Home</a>
          </li>
          <li class="nav-item">
            <a class="nav-link" href="courses.html">Courses</a>
          </li>
          ${localStorage.currentUser === "admin" ? "" : 
          `<li class="nav-item">
          <a class="nav-link" href="profile.html">My Profile</a>
          </li>`
          }
          <li class="nav-item">
            <a class="nav-link" href="../index.html" onclick="logout()">Log out</a>
          </li>
        </ul>
      </div>
    </div>
  </nav>
`);

function logout() {
  localStorage.removeItem("currentUser");
}