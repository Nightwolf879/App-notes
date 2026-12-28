import AddButton from "./components/AddButton";
import NoteWindow from "./components/NoteWindow";
import "./App.css";

function App(){
  return(
    <div className = "page">
      <div className = "top-bar">
        <AddButton onClick={() => console.log("add clicked")} />
      </div>
      <NoteWindow>
        <p>No notes yet. Click + to start one.</p>
      </NoteWindow>
    </div>
  )
}

export default App;