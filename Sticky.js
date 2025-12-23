const addNoteBtn = document.getElementById("addNoteBtn");
const deleteSelectedBtn = document.getElementById("deleteSelectedBtn");
const deleteAllBtn = document.getElementById("deleteAllBtn");
const notesContainer = document.getElementById("notesContainer");

const gradients = [
  "linear-gradient(#fff9c4, #ffe082)",
  "linear-gradient(#e0f2fe, #bae6fd)",
  "linear-gradient(#dcfce7, #bbf7d0)",
  "linear-gradient(#fce7f3, #fbcfe8)",
  "linear-gradient(#ede9fe, #ddd6fe)",
  "linear-gradient(#fef3c7, #fde68a)"
];

function loadNotes() {
  const data = JSON.parse(localStorage.getItem("stickyNotes")) || [];
  data.forEach(note => createNote(note.text, note.color));
}

function createNote(text = "", color = "") {
  const note = document.createElement("div");
  note.className = "note";

  const bg = color || gradients[Math.floor(Math.random() * gradients.length)];
  note.style.background = bg;

  note.innerHTML = `
    <input type="checkbox" class="select-checkbox">
    <textarea class="note-textarea" placeholder="Write something...">${text}</textarea>
    <button class="deleteBtn">✖</button>`;

  notesContainer.appendChild(note); 
  const noteW = note.offsetWidth;
  const noteH = note.offsetHeight;

  const maxX = notesContainer.clientWidth - noteW - 10;
  const maxY = notesContainer.clientHeight - noteH - 10;

  let x, y, overlap, tries = 0;

  do {
    x = Math.random() * maxX;
    y = Math.random() * maxY;
    overlap = false;

    document.querySelectorAll(".note").forEach(n => {
      if (n === note) return;
      const r = n.getBoundingClientRect();
      const nr = note.getBoundingClientRect();

      if (
        x < r.left + r.width &&
        x + noteW > r.left &&
        y < r.top + r.height &&
        y + noteH > r.top
      ) {
        overlap = true;
      }
    });

    tries++;
  } while (overlap && tries < 40);

  note.style.left = x + "px";
  note.style.top = y + "px";

  note.querySelector("textarea").oninput = saveNotes;

  note.querySelector(".deleteBtn").onclick = () => {
    note.remove();
    saveNotes();
  };

  saveNotes();
}

addNoteBtn.onclick = () => createNote();

deleteSelectedBtn.onclick = () => {
  const selectedNotes = document.querySelectorAll(".select-checkbox:checked");

  if (selectedNotes.length === 0) {
    alert("No notes selected!");
    return;
  }
  selectedNotes.forEach(checkbox => {
    checkbox.closest(".note").remove();
  });

  saveNotes();
};

deleteAllBtn.onclick = () => {
  notesContainer.innerHTML = "";
  localStorage.removeItem("stickyNotes");
};

function saveNotes() {
  const notes = [];
  document.querySelectorAll(".note").forEach(note => {
    notes.push({
      text: note.querySelector("textarea").value,
      color: note.style.background
    });
  });
  localStorage.setItem("stickyNotes", JSON.stringify(notes));
}

loadNotes();
