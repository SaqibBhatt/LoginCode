const notesKey = "userNotes";
const userNameSpan = document.getElementById("userName");
const logoutBtn = document.getElementById("logoutBtn");
const addNoteBtn = document.getElementById("addNoteBtn");
const notesContainer = document.getElementById("notesContainer");
const noteModal = document.getElementById("noteModal");
const closeModal = document.querySelector(".close");
const noteForm = document.getElementById("noteForm");
const noteIdInput = document.getElementById("noteId");
const noteTitle = document.getElementById("noteTitle");
const noteContent = document.getElementById("noteContent");
const notePinned = document.getElementById("notePinned");

let notes = JSON.parse(localStorage.getItem(notesKey)) || [];

document.addEventListener("DOMContentLoaded", () => {
    userNameSpan.textContent = "Welcome, User!";
    renderNotes();
});

logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("loggedIn");
    window.location.href = "login.html";
});

addNoteBtn.addEventListener("click", () => {
    noteForm.reset();
    noteIdInput.value = "";
    document.getElementById("modalTitle").textContent = "Add New Note";
    noteModal.style.display = "flex";
    document.body.classList.add("modal-open");
});

closeModal.addEventListener("click", () => {
    noteModal.style.display = "none";
    document.body.classList.remove("modal-open");
});

noteForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const id = noteIdInput.value;
    const newNote = {
        id: id || Date.now().toString(),
        title: noteTitle.value,
        content: noteContent.value,
        pinned: notePinned.checked,
    };

    if (id) {
        const index = notes.findIndex(n => n.id === id);
        notes[index] = newNote;
    } else {
        notes.push(newNote);
    }

    localStorage.setItem(notesKey, JSON.stringify(notes));
    renderNotes();
    noteModal.style.display = "none";
    document.body.classList.remove("modal-open");
});

function renderNotes() {
    notesContainer.innerHTML = "";

    const sortedNotes = [...notes].sort((a, b) => b.pinned - a.pinned);

    sortedNotes.forEach(note => {
        const noteDiv = document.createElement("div");
        noteDiv.className = "note";
        noteDiv.innerHTML = `
            <h3>${note.title}</h3>
            <p>${note.content}</p>
            <div class="note-actions">
                <button onclick="editNote('${note.id}')">Edit</button>
                <button onclick="deleteNote('${note.id}')">Delete</button>
            </div>
        `;
        notesContainer.appendChild(noteDiv);
    });
}

function editNote(id) {
    const note = notes.find(n => n.id === id);
    if (note) {
        noteIdInput.value = note.id;
        noteTitle.value = note.title;
        noteContent.value = note.content;
        notePinned.checked = note.pinned;
        document.getElementById("modalTitle").textContent = "Edit Note";
        noteModal.style.display = "flex";
        document.body.classList.add("modal-open");
    }
}

function deleteNote(id) {
    notes = notes.filter(n => n.id !== id);
    localStorage.setItem(notesKey, JSON.stringify(notes));
    renderNotes();
}
