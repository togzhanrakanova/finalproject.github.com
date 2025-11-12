document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("noteForm");
  const titleInput = document.getElementById("noteTitle");
  const textInput = document.getElementById("noteText");
  const dateInput = document.getElementById("noteDate");
  const imageInput = document.getElementById("noteImage");

  const notesRow1 = document.getElementById("notesRow1");
  const notesRow2 = document.getElementById("notesRow2");
  const searchInput = document.getElementById("searchInput");
  const clearSearchBtn = document.getElementById("clearSearch");
  const DEFAULT_IMAGE = "coffee.jpeg";
  function createCardElement(
    title,
    text,
    dateStr,
    imgUrl,
    insertIntoFirstRow = true
  ) {
    const col = document.createElement("div");
    col.className = "col-md-4 note-card";
    col.setAttribute("data-date", dateStr);
    col.setAttribute("data-title", title || "");

    const card = document.createElement("div");
    card.className = "card h-100 shadow-sm fade-in new-card";

    const img = document.createElement("img");
    img.className = "card-img-top";
    img.alt = title || "note image";
    img.src = imgUrl || DEFAULT_IMAGE;
    img.loading = insertIntoFirstRow ? "eager" : "lazy";

    const body = document.createElement("div");
    body.className = "card-body";

    const h5 = document.createElement("h5");
    h5.className = "card-title";
    h5.textContent = title;

    const p = document.createElement("p");
    p.className = "card-text";
    p.textContent = text;

    const smallDate = document.createElement("small");
    smallDate.className = "text-muted d-block mb-2 card-date";
    smallDate.textContent = dateStr;

    const footer = document.createElement("div");
    footer.className =
      "card-footer bg-transparent border-0 d-flex justify-content-end";

    const delBtn = document.createElement("button");
    delBtn.className = "btn btn-sm btn-outline-danger delete-btn";
    delBtn.textContent = "Delete";
    body.appendChild(h5);
    body.appendChild(p);
    body.appendChild(smallDate);
    card.appendChild(img);
    card.appendChild(body);
    footer.appendChild(delBtn);
    card.appendChild(footer);
    col.appendChild(card);
    delBtn.addEventListener("click", () => {
      col.classList.add("remove-card");

      setTimeout(() => col.remove(), 300);
    });

    return col;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const title = titleInput.value.trim();
    const text = textInput.value.trim();
    const date = dateInput.value;
    const imageUrl = imageInput.value.trim();

    if (!title || !text || !date) return;

    const newCol = createCardElement(
      title,
      text,
      date,
      imageUrl || DEFAULT_IMAGE,
      true
    );

    notesRow1.insertBefore(newCol, notesRow1.firstChild);

    if (notesRow1.children.length > 3) {
      const moved = notesRow1.lastElementChild;
      const img = moved.querySelector("img");
      if (img) img.loading = "lazy";
      notesRow2.insertBefore(moved, notesRow2.firstChild);
    }
    titleInput.value = "";
    textInput.value = "";
    dateInput.value = "";
    imageInput.value = "";

    const modalEl = document.getElementById("noteModal");
    const bsModal = bootstrap.Modal.getInstance(modalEl);
    if (bsModal) bsModal.hide();

    setTimeout(() => {
      const added = notesRow1.querySelector(".new-card");
      if (added) {
        added.classList.add("show-card");
        setTimeout(() => added.classList.remove("new-card"), 400);
      }
    }, 80);
  });

  function attachDeleteToExisting() {
    document.querySelectorAll(".note-card .delete-btn").forEach((btn) => {
      const col = btn.closest(".note-card");
      btn.addEventListener("click", () => {
        col.classList.add("remove-card");
        setTimeout(() => col.remove(), 300);
      });
    });
  }
  attachDeleteToExisting();

  function filterNotes(query) {
    const normalized = query.trim().toLowerCase();
    const noteCols = document.querySelectorAll(".note-card");

    noteCols.forEach((col) => {
      const date = (col.getAttribute("data-date") || "").toLowerCase();
      const title = (col.getAttribute("data-title") || "").toLowerCase();
      const textNode =
        (col.querySelector(".card-text") || {}).textContent || "";
      const text = textNode.toLowerCase();

      const match =
        normalized === "" ||
        date.includes(normalized) ||
        title.includes(normalized) ||
        text.includes(normalized);

      if (match) {
        col.style.display = "";

        col.classList.remove("note-highlight");
        if (normalized !== "") {
          void col.offsetWidth;
          col.classList.add("note-highlight");
          setTimeout(() => col.classList.remove("note-highlight"), 900);
        }
      } else {
        col.style.display = "none";
      }
    });
  }

  searchInput.addEventListener("input", (e) => {
    filterNotes(e.target.value);
  });

  clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    filterNotes("");
    searchInput.focus();
  });

  searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      searchInput.value = "";
      filterNotes("");
    }
  });

  function refreshLazyLoadingPolicy() {
    notesRow1.querySelectorAll("img").forEach((img) => (img.loading = "eager"));
    notesRow2.querySelectorAll("img").forEach((img) => (img.loading = "lazy"));
  }
  window.addEventListener("resize", refreshLazyLoadingPolicy);
  refreshLazyLoadingPolicy();
});
