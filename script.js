const form = document.getElementById("studentForm");
const table = document.getElementById("studentTable");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    // Get values
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const age = document.getElementById("age").value;
    const course = document.getElementById("course").value;

    // Create row
    const row = document.createElement("tr");

    row.innerHTML = `
    <td>${name}</td>
    <td>${email}</td>
    <td>${age}</td>
    <td>${course}</td>
  `;

    // Add to table
    table.appendChild(row);

    // Reset form
    form.reset();
});