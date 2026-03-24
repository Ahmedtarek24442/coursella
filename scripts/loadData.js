// Get users from json file and store them in local storage
export function loadUsers() {
  let usersRequest = new XMLHttpRequest()
  usersRequest.open("GET", "../data/users.json");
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
}

// Get Courses from json File and Store them in Local Storage
export function loadCourses() {
  fetch('../data/courses.json')
  .then(response => response.json())
  .then(data => {
    courses = data;
    localStorage.setItem("coursesDB", JSON.stringify(courses));
  })
  .catch(error => console.error('Error fetching courses:', error));
}