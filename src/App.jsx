import AddButton from "./components/AddButton";
import NoteWindow from "./components/NoteWindow";
import NoteCard from "./components/NoteCard";
import NoteForm from "./components/NoteForm";
import "./App.css";
import { useState, useEffect } from "react";

function App(){
  const [notes, setNotes] = useState(() => {
    const saved = sessionStorage.getItem("notes");
    return saved ? JSON.parse(saved) : [];
  });
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingNote, setEditingNote] = useState(null);

  useEffect(() => {
    sessionStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  function openEditForm(note) {
    setEditingNote(note);
    setIsFormOpen(true);
  }

  function closeForm() {
    setEditingNote(null);
    setIsFormOpen(false);
  }

  function saveNote(data) {
    if (editingNote) {
      setNotes(
        notes.map((note) =>
        note.id === editingNote.id ? { ...note, ...data } : note
      )
      );
    } else {
      setNotes([...notes, { id: crypto.randomUUID(), ...data }]);
    }
    closeForm();
  }

  function deleteNote(id) {
    setNotes(notes.filter((note) => note.id !== id));
  }

  return (
    <div className = "page">
      <div className = "top-bar">
        <h1>Notes</h1>
        <AddButton onClick={() => setIsFormOpen(true)} />
      </div>
      <NoteWindow>
        {notes.length === 0 ? (
          <p>No notes yet. Click + to start.</p>
        ) : (
          <div className="note-grid">
            {notes.map((note) => (
              <NoteCard
              key = {note.id}
              note = {note}
              onModify={openEditForm}
              onDelete={deleteNote}
              />
            ))}
          </div>
        )}
      </NoteWindow>
      {isFormOpen && (
        <NoteForm
        initialNote={editingNote}
        onSave={saveNote}
        onCancel={closeForm}
        />
      )}
    </div>
  )
}

export default App;