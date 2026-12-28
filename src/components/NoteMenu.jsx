import { useState } from "react";

function NoteMenu({ onModify, onCopy, onDelete }) {
    const [ isOpen, setIsOpen] = useState(false);

    function choose(action) {
        setIsOpen(false);
        action();
    }

    return (
        <div className="note-menu">
            <button onClick={() => setIsOpen(!isOpen)} aria-label = "Note options">
                ⋮
            </button>
            {isOpen && (
                <div className="menu-list">
                    <button onClick={() => choose(onModify)}>Modify</button>
                    <button onClick={() => choose(onCopy)}>Copy</button>
                    <button onClick={() => choose(onDelete)}>Delete</button>
                </div>
            )}
        </div>
    )
}

export default NoteMenu;