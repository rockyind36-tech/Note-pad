const titleInput = document.getElementById("titleInput");
const noteInput = document.getElementById("noteInput");
const bgColorInput = document.getElementById("bgColorInput");
const textColorInput = document.getElementById("textColorInput");
const imageInput = document.getElementById("imageInput");
const addBtn = document.getElementById("addBtn");
const notesList = document.getElementById("notesList");

let notes = JSON.parse(localStorage.getItem("notes")) || [];
let editIndex = -1;

function saveNotes() {
  localStorage.setItem("notes", JSON.stringify(notes));
}

function renderNotes() {
  notesList.innerHTML = "";

  notes.forEach((note, index) => {
    const noteDiv = document.createElement("div");
    noteDiv.className = "note";
    noteDiv.style.background = note.bgColor;
    noteDiv.style.color = note.textColor;

    noteDiv.innerHTML = `
      <h3>${note.title}</h3>
      <p>${note.text}</p>
      ${note.image ? `<img src="${note.image}" alt="note image">` : ""}
      <div class="actions">
        <button class="editBtn">Edit</button>
        <button class="deleteBtn">Delete</button>
      </div>
    `;

    noteDiv.querySelector(".editBtn").addEventListener("click", () => {
      titleInput.value = note.title;
      noteInput.value = note.text;
      bgColorInput.value = note.bgColor;
      textColorInput.value = note.textColor;
      editIndex = index;
      addBtn.textContent = "Update Note";
    });

    noteDiv.querySelector(".deleteBtn").addEventListener("click", () => {
      notes.splice(index, 1);
      saveNotes();
      renderNotes();
    });

    notesList.appendChild(noteDiv);
  });
}

function addOrUpdateNote() {
  const title = titleInput.value.trim();
  const text = noteInput.value.trim();

  if (title === "" && text === "") return;

  const file = imageInput.files[0];

  const finishSave = (image = "") => {
    const noteObj = {
      title,
      text,
      bgColor: bgColorInput.value,
      textColor: textColorInput.value,
      image
    };

    if (editIndex === -1) {
      notes.unshift(noteObj);
    } else {
      notes[editIndex] = noteObj;
      editIndex = -1;
      addBtn.textContent = "Add Note";
    }

    saveNotes();
    renderNotes();

    titleInput.value = "";
    noteInput.value = "";
    bgColorInput.value = "#ffffff";
    textColorInput.value = "#111111";
    imageInput.value = "";
  };

  if (file) {
    const reader = new FileReader();
    reader.onload = function (e) {
      finishSave(e.target.result);
    };
    reader.readAsDataURL(file);
  } else {
    finishSave(editIndex !== -1 ? notes[editIndex]?.image || "" : "");
  }
}

addBtn.addEventListener("click", addOrUpdateNote);

renderNotes();