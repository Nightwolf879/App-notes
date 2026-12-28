import AddButton from "./components/AddButton";
import NoteWindow from "./components/NoteWindow";
import NoteCard from "./components/NoteCard";
import NoteForm from "./components/NoteForm";
import "./App.css";
import { useState } from "react";

function App(){
  const [notes, setNotes] = useState([]);
  const [isFormOpen, setIsFormOpen] = useState(false);

  function addNotes(newNote) {
    setNotes([...notes, { id: crypto.randomUUID(), ...newNote }]);
    setIsFormOpen(false);
  }


  return(
    <div className = "page">
      <div className = "top-bar">
        <AddButton onClick={() => setIsFormOpen(true)} />
      </div>
      <NoteWindow>
        {notes.length === 0 ? (
          <p>No notes yet. Click + to start.</p>
        ) : (
          <div className = "note-grid">
            {notes.map((note) => (
              <NoteCard key = {note.id} note = {note} />
            ))}
          </div>
        )}
      </NoteWindow>
      {isFormOpen && (
        <NoteForm onSave={addNotes} onCancel={() => setIsFormOpen(false)} />
      )}
    </div>
  )
}

export default App;