const API_URL = "http://localhost:3000/students";
const student = document.getElementById("name");
const box = document.getElementById("box");
console.log(student, box);

async function getStudents() {
  let res = await fetch(API_URL);
  let data = await res.json();

  box.innerHTML = "";
  data.forEach((student) => {
    box.innerHTML += `
    <p>${student.name}
    <button onclick="updateStudent(${student.id})">🖋️Edit</button>
    <button onclick="deleteStudent(${student.id})">🧹Delete</button>
    </p>
    `;
  });
}
getStudents();

async function createStudent() {
  (await fetch(API_URL),
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: Json.stringify({
        name: student.value,
      }),
    });
  getStudents();
}

async function deleteStudent(id) {
  await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });
  getStudents();
}

async function updateStudent(id) {
  let newName = prompt("Enter your name!");
  await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      id: id,
      name: newName,
    }),
  });
  getStudents();
}
