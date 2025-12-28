const getStudentsBtn = document.querySelector("#get-students-btn");
const tbody = document.querySelector("#students-table tbody");
const addStudentForm = document.querySelector("#add-student-form");
const nameInput = document.querySelector("#name");
const ageInput = document.querySelector("#age");
const courseInput = document.querySelector("#course");
const skillsInput = document.querySelector("#skills");
const emailInput = document.querySelector("#email");
const isEnrolled = document.querySelector("#isEnrolled");

getStudentsBtn.addEventListener("click", getStudents);
addStudentForm.addEventListener("submit", addStudent);

function getStudents() {
  fetch("https://695192af70e1605a108a60fb.mockapi.io/students")
    .then((response) => response.json())
    .then((data) => renderStudents(data))
    .catch((error) => console.warn("Помилка отримання студентів", error));
}

function renderStudents(students) {
  tbody.innerHTML = "";

  students.forEach((student) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.age}</td>
            <td>${student.course}</td>
            <td>${student.skills.join(", ")}</td>
            <td>${student.email}</td>
            <td>${student.isEnrolled ? "Так" : "Ні"}</td>
            <td>
                <button class="update-btn">Оновити</button>
                <button class="delete-btn">Видалити</button>
            </td>
        `;
    tbody.appendChild(tr);

    tr.querySelector(".update-btn").addEventListener("click", () =>
      updateStudent(student.id)
    );
    tr.querySelector(".delete-btn").addEventListener("click", () =>
      deleteStudent(student.id)
    );
  });
}

function addStudent(e) {
  e.preventDefault();

  const student = {
    name: nameInput.value,
    age: Number(ageInput.value),
    course: courseInput.value,
    skills: skillsInput.value.split(",").map((skill) => skill.trim()),
    email: emailInput.value,
    isEnrolled: isEnrolled.checked,
  };

  fetch("https://695192af70e1605a108a60fb.mockapi.io/students", {
    method: "POST",
    body: JSON.stringify(student),
    headers: {
      "Content-Type": "application/json; charset=UTF-8",
    },
  })
    .then((response) => response.json())
    .then((data) => {
      console.info("Студента додано!", data);
      getStudents();
      addStudentForm.reset();
    })
    .catch((error) => console.warn("Помилка додавання студента", error));
}

function updateStudent(id) {
  const name = prompt("Введіть нове ім'я");
  const age = prompt("Введіть новий вік");
  const course = prompt("Введіть новий курс");
  const skills = prompt("Введіть нові навички (через кому)");
  const email = prompt("Введіть новий email");
  const isEnrolled = confirm("Чи записаний студент?");

  const updatedData = {};

  if (name !== null) updatedData.name = name;
  if (age !== null) updatedData.age = Number(age);
  if (course !== null) updatedData.course = course;
  if (skills !== null)
    updatedData.skills = skills.split(",").map((skill) => skill.trim());
  if (email !== null) updatedData.email = email;
  updatedData.isEnrolled = isEnrolled;

  fetch(`https://695192af70e1605a108a60fb.mockapi.io/students/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updatedData),
  })
    .then((response) => response.json())
    .then((data) => {
      console.info("Студента оновлено!", data);
      getStudents();
    })
    .catch((error) => console.warn("Помилка оновлення студента", error));
}

function deleteStudent(id) {
  fetch(`https://695192af70e1605a108a60fb.mockapi.io/students/${id}`, {
    method: "DELETE",
  })
    .then(() => {
      console.info("Студента видалено!");
      getStudents();
    })
    .catch((error) => console.warn("Помилка видалення студента", error));
}
