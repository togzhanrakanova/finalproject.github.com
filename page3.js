document.addEventListener("DOMContentLoaded", () => {
  const addBtn = document.getElementById("addHabit");
  const input = document.getElementById("habitInput");
  const tableBody = document.getElementById("habitTableBody");
  document.querySelector(".tracker-container").classList.add("fade-in");

  addBtn.addEventListener("click", addHabit);
  input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") addHabit();
  });

  function addHabit() {
    const habitName = input.value.trim();
    if (!habitName) return;

    const newRow = document.createElement("tr");
    newRow.innerHTML = `
            <td>${habitName}</td>
            ${Array(7).fill('<td><input type="checkbox"></td>').join("")}
            <td><button class="btn btn-sm btn-link text-secondary edit-btn">✎</button></td>
            <td><button class="btn btn-sm btn-link text-danger delete-btn">X</button></td>
          `;
    tableBody.appendChild(newRow);
    input.value = "";
  }

  tableBody.addEventListener("click", (e) => {
    const row = e.target.closest("tr");

    if (e.target.classList.contains("delete-btn")) {
      row.remove();
    }

    if (e.target.classList.contains("edit-btn")) {
      const cell = row.querySelector("td:first-child");
      const currentName = cell.textContent;
      const newName = prompt("Edit habit name:", currentName);
      if (newName !== null && newName.trim() !== "") {
        cell.textContent = newName.trim();
      }
    }
  });
});
