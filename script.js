
let students = [];

function addStudent() {
    let roll = document.getElementById("roll").value;
    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;
    let course = document.getElementById("course").value;

    if (!roll || !name || !age || !course) {
        alert("Fill all fields");
        return;
    }

    let exists = students.find(s => s.roll == roll);
    if (exists) {
        alert("Student already exists");
        return;
    }

    students.push({ roll, name, age, course });
    displayStudents();
    clearFields();
}

function displayStudents() {
    let table = document.getElementById("studentTable");
    table.innerHTML = "";

    students.forEach((s, index) => {
        table.innerHTML += `
            <tr>
                <td>${s.roll}</td>
                <td>${s.name}</td>
                <td>${s.age}</td>
                <td>${s.course}</td>
                <td>
                    <button onclick="deleteStudent(${index})">Delete</button>
                </td>
            </tr>
        `;
    });
}

function searchStudent() {
    let roll = document.getElementById("roll").value;
    let student = students.find(s => s.roll == roll);

    if (student) {
        document.getElementById("name").value = student.name;
        document.getElementById("age").value = student.age;
        document.getElementById("course").value = student.course;
    } else {
        alert("Student not found");
    }
}

function updateStudent() {
    let roll = document.getElementById("roll").value;
    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;
    let course = document.getElementById("course").value;

    let student = students.find(s => s.roll == roll);

    if (student) {
        student.name = name;
        student.age = age;
        student.course = course;
        displayStudents();
        clearFields();
        alert("Student Updated");
    } else {
        alert("Student not found");
    }
}

function deleteStudent(index) {
    students.splice(index, 1);
    displayStudents();
}

function clearFields() {
    document.getElementById("roll").value = "";
    document.getElementById("name").value = "";
    document.getElementById("age").value = "";
    document.getElementById("course").value = "";
}
