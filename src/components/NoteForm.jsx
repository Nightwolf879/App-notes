import { useState } from "react";

function NoteForm({ onSave, onCancel }) {
    const [title, setTitle] = useState("");
    const [text, setText] = useState("");

    function handleSubmit(event) {
        event.preventDefault();
        if(!title.trim() && !text.trim()) return;
        onSave({ title, text });
    }

    return(
        <div className = "overlay">
            <form className = "note-form" onSubmit={handleSubmit}>
                <input
                placeholder="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                autoFocus
                />
                <textarea
                placeholder="Write your note"
                rows = "5"
                value = {text}
                onChange={(e) => setText(e.target.value)}
                />
                <div className="form-buttons">
                    <button type="button" onClick={onCancel}>Cancel</button>
                    <button type = "submit">Save</button>
                </div>
            </form>
        </div>
    )
}

export default NoteForm;