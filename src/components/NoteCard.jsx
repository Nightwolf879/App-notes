import NoteMenu from "./NoteMenu";

function NoteCard({ note, onModify, onDelete }) {
    function copyNote() {
        navigator.clipboard.writeText(`${note.title}\n${note.text}`)
    }

    return (
        <div className = "note-card">
            <NoteMenu
            onModify={() => onModify(note)}
            onCopy={copyNote}
            onDelete={() => onDelete(note.id)}
            />
            <h3>{note.title}</h3>
            <p>{note.text}</p>
        </div>
    )
}

export default NoteCard;