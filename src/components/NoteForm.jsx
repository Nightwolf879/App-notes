import { useState } from "react";

function NoteForm({ initialNote,onSave, onCancel }) {
    const [title, setTitle] = useState(initialNote?.title ?? "");
    const [text, setText] = useState(initialNote?.text ?? "");

    function handleSubmit(event) {
        event.preventDefault();
        if(!title.trim() && !text.trim()) return;
        onSave({ title, text });
    }

    function handlePaste(event) {
        const pasted = event.clipboardData.getData("text").replace(/\r/g, "");
        if(!pasted.includes("\n")) return;
        event.preventDefault();
        const [firstLine, ...rest] = pasted.split("\n");
        setTitle(firstLine);
        setText(rest.join("\n"));
    }

    return(
        <div className = "overlay">
            <form className = "note-form" onSubmit={handleSubmit}>
                <input
                placeholder="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                onPaste={handlePaste}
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