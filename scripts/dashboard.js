// Get Courses from json File and Store them in Local Storage
fetch('../data/courses.json')
  .then(response => response.json())
  .then(data => {
    if (!localStorage.getItem("coursesDB")) {
      localStorage.setItem("coursesDB", JSON.stringify(data));
    }
    startDashboard();
  })
  .catch(error => console.error('Error fetching courses:', error));

function startDashboard() {
  
  // Fill Stats Numbers From DB
  
  // Number of Students Registered
  const totalUsers = document.getElementById("total-users");
  totalUsers.textContent = JSON.parse(localStorage.usersDB).length - 1;
  
  // Number of Courses the Site Provides
  const totalCourses = document.getElementById("total-courses");
  totalCourses.textContent = JSON.parse(localStorage.coursesDB).length;
  
  // Number of Enrollments of all Students
  const totalEnrollments = document.getElementById("total-enrollments");
  let enrolls = 0;
  let users = JSON.parse(localStorage.usersDB);
  users.forEach(u => {
    enrolls += u.courses.length;
  });
  totalEnrollments.textContent = enrolls;
  
  // Total Money Earned from Enrollments
  const totalRevenue = document.getElementById("total-revenue");
  let revenue = 0;
  let siteCourses = JSON.parse(localStorage.coursesDB);
  
  users.forEach(u => {
    u.courses.forEach(courseId => {
      let course = siteCourses.find(c => c.id === courseId);
      if (course) {
        revenue += Number(course.price.replace("$", ""));
      }
    });
  });
  totalRevenue.textContent = "$" + revenue;
  
  
  // Fill Students Table From DB
  const usersTable = document.querySelector("#users-table tbody");
  let students = users.filter(u => u.role === "user");
  students.forEach(s => {
    let userCourses = [];
    let userCoursesIds = s.courses;
    let siteCourses = JSON.parse(localStorage.coursesDB);
    siteCourses.forEach(c => {
      if (userCoursesIds.includes(c.id)) {
        userCourses.push(c.title);
      }
    })
    
    let userRow = `
    <tr>
        <td class="p-3">${s.id}</td>
        <td class="p-3">${s.username}</td>
        <td class="p-3">${s.gender}</td>
        <td class="p-3">${s.email}</td>
        <td class="p-3">${userCourses.join(", ") || "_"}</td>
        <td class="p-3">
        <div class="d-flex justify-content-center align-items-center">
        <button class="edt-usr btn btn-success rounded-circle edt-btn me-2" title="Edit student info">
          <i class="fas fa-edit"></i>
        </button>
        <button class="del-usr btn btn-danger rounded-circle del-btn" title="Delete student">
          <i class="fas fa-trash-alt"></i>
        </button>
        </div>
        </td>
        </tr>
        `;
        
        usersTable.innerHTML += userRow;
        
      })
      
  // Fill Courses Table From DB
  const coursesTable = document.querySelector("#courses-table tbody");
  let courses = JSON.parse(localStorage.coursesDB);
  
  courses.forEach(c => {
    
    let courseRow = `
    <tr>
    <td>${c.id}</td>
    <td>${c.title}</td>
    <td>${c.description}</td>
    <td>${c.category}</td>
    <td>${c.price}</td>
    <td>
    <div class="d-flex align-items-center justify-content-center">
    <button class="edt-crs btn btn-success rounded-circle edt-btn me-2" title="Update course info">
      <i class="fas fa-edit"></i>
    </button>
    
    <button class="del-crs btn btn-danger rounded-circle del-btn" title="Delete course">
      <i class="fas fa-trash-alt"></i>
    </button>
    </div>
    </td>
    </tr>
    `;
    
    coursesTable.innerHTML += courseRow;
    
  })
  
  
  // Bootstrap Modal Instances
  const editModal = new bootstrap.Modal(document.getElementById('editModal'));
  const deleteModal = new bootstrap.Modal(document.getElementById('deleteModal'));
  const addModal = new bootstrap.Modal(document.getElementById('addModal'));
  const addCourseModal = new bootstrap.Modal(document.getElementById("addCourseModal"));
  const editCourseModal = new bootstrap.Modal(document.getElementById("editCourseModal"));
  const deleteCourseModal = new bootstrap.Modal(document.getElementById("deleteCourseModal"));
  
  let editIndex;
  let deleteIndex;
  let editCourseIndex;
  let deleteCourseIndex;
  
  // Edit Student Buttons
  document.querySelectorAll(".edt-usr").forEach((btn, index) => {
    btn.addEventListener("click", () => {
      editIndex = index + 1;
      const user = users[index+1];
      
      // Fill form fields
      document.getElementById("editUsername").value = user.username;
      document.getElementById("editEmail").value = user.email;
      document.getElementById("editGender").value = user.gender;
      document.getElementById("editIndex").value = editIndex;
      
      // Show modal
      editModal.show();
    });
  });
  
  // Save Changes
  document.getElementById("saveEditBtn").addEventListener("click", () => {
    const index = document.getElementById("editIndex").value;
    users[index].username = document.getElementById("editUsername").value;
    users[index].email = document.getElementById("editEmail").value;
    users[index].gender = document.getElementById("editGender").value;
    
    localStorage.setItem("usersDB", JSON.stringify(users));
    alert("Student info was updated successfullt.");
    location.reload();
  });

  // Delete Student Buttons
  document.querySelectorAll(".del-usr").forEach((btn, index) => {
    btn.addEventListener("click", () => {
      deleteIndex = index + 1;
      const user = users[index + 1];
      document.getElementById("deleteUsername").textContent = user.username;
      
      deleteModal.show();
    });
  });
  
  // Confirm Delete
  document.getElementById("confirmDeleteBtn").addEventListener("click", () => {
    users.splice(deleteIndex, 1);
    localStorage.setItem("usersDB", JSON.stringify(users));
    deleteModal.hide();
    alert(`Student deleted successfully.`);
    location.reload(); 
  });
  
  
  // Add Student 
  document.getElementById("addUserBtn").addEventListener("click", () => {
    addModal.show();
  });
  
  document.getElementById("confirmAddBtn").addEventListener("click", () => {
    
    let users = JSON.parse(localStorage.getItem("usersDB"));

    let newUser = {
      id: users[users.length - 1].id + 1,
      username: document.getElementById("addUsername").value,
      email: document.getElementById("addEmail").value,
      gender: document.getElementById("addGender").value,
      password: "st123",
      courses: [],
      role: "user"
    };
    
    users.push(newUser);
    
    localStorage.setItem("usersDB", JSON.stringify(users));
    
    addModal.hide();
    location.reload();
  });
  
  // Add Course 
  document.getElementById("addCourseBtn").addEventListener("click", () => {
    addCourseModal.show();
  });
  
  document.getElementById("confirmAddCourse").addEventListener("click", () => {
    
    let courses = JSON.parse(localStorage.getItem("coursesDB"));
    
    let newCourse = {
      id: courses[courses.length - 1].id + 1,
      title: document.getElementById("courseTitle").value,
      description: document.getElementById("courseDesc").value,
      category: document.getElementById("courseCat").value,
      price: document.getElementById("coursePrice").value,
      image: document.getElementById("courseImg").value 
    };
    
    courses.push(newCourse);

    localStorage.setItem("coursesDB", JSON.stringify(courses));
    
    alert("Course Added Successfully.");
    
    location.reload();
  });
  
  // Edit Course Info
  document.querySelectorAll(".edt-crs").forEach((btn, index) => {
    
    btn.addEventListener("click", () => {
      
      editCourseIndex = index;
      
      let courses = JSON.parse(localStorage.getItem("coursesDB"));
      let course = courses[index];
      
      document.getElementById("editCourseTitle").value = course.title;
      document.getElementById("editCourseDesc").value = course.description;
      document.getElementById("editCourseCat").value = course.category;
      document.getElementById("editCoursePrice").value = course.price;
      document.getElementById("editCourseImg").value = course.image;
      
      editCourseModal.show();
      
    });
    
  });
  
  document.getElementById("saveCourseEdit").addEventListener("click", () => {
    
    let courses = JSON.parse(localStorage.getItem("coursesDB"));
    
    courses[editCourseIndex].title =
    document.getElementById("editCourseTitle").value;
    
    courses[editCourseIndex].description =
    document.getElementById("editCourseDesc").value;

    courses[editCourseIndex].category =
      document.getElementById("editCourseCat").value;

      courses[editCourseIndex].price =
      document.getElementById("editCoursePrice").value;
      
      courses[editCourseIndex].image =
      document.getElementById("editCourseImg").value;
      
      localStorage.setItem("coursesDB", JSON.stringify(courses));
      
      alert("Course updated successfully ✨");
      
      location.reload();
    });
    
    // Delete Course
    document.querySelectorAll(".del-crs").forEach((btn, index) => {
      
      btn.addEventListener("click", () => {
        
        deleteCourseIndex = index;
        
        let courses = JSON.parse(localStorage.getItem("coursesDB"));
        
        document.getElementById("deleteCourseTitle").textContent =
        courses[index].title;
        
        deleteCourseModal.show();
        
      });
      
    });
    
    document.getElementById("confirmDeleteCourse")
    .addEventListener("click", () => {

      let courses = JSON.parse(localStorage.getItem("coursesDB"));

      courses.splice(deleteCourseIndex, 1);
      
      localStorage.setItem("coursesDB", JSON.stringify(courses));

      let users = JSON.parse(localStorage.getItem("usersDB"));
      users.forEach(user => {
        if (user.courses.includes(deleteCourseIndex)) {
          users.splice(users.indexOf(deleteCourseIndex));
        }
      })
      
      deleteCourseModal.hide();
      
      alert("Course deleted successfully 💣");
      
      location.reload();
    });
    
}