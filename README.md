# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

# Project Notes

REACT NOTES APP - STUDY GUIDE

Marks used: [MUST] learn this [KNOW] just recognise it [SKIP] not needed now

1. MY PROJECT

A notes website made with React and Vite.

- A large window in the middle of a background page
- "Notes" title at the top left, + button at the top right
- Add, modify, copy and delete notes using a 3-dot menu
- Pasting a copied note into the title box fills title and text separately
- Notes stay after refresh, but are erased when the tab is closed

Say it in an interview:
"I built a notes app in React where you can add, edit, copy and delete notes.
App holds the list of notes and passes data and functions to child components.
Notes are saved in session storage."

2. BASIC WORDS

React [MUST]
A JavaScript library for building screens out of small reusable pieces.

Component [MUST]
One piece of the screen, written as a function. Its name starts with a capital.
Example: AddButton is the + button.

JSX [MUST]
HTML-like code written inside JavaScript. Use className instead of class,
and { } to put JavaScript inside it.

Props [MUST]
Things a parent gives to a child, like values passed to a function.
Example: App gives NoteCard a note and an onDelete function.
The child must list them: function NoteCard({ note, onModify, onDelete })
(We forgot onDelete once, so Delete did not work.)

children [KNOW]
A special prop: whatever you put between a component's opening and closing tags.

State [MUST]
Data a component remembers. When it changes, the screen updates.
Example: const [notes, setNotes] = useState([]);
notes = current value, setNotes = changes it, [] = starting value.
Always change it with the set function.

Hooks [MUST]
Special React functions starting with "use".

- useState: remembers data.
- useEffect: runs code after the screen updates. We use it to save notes.
  [notes] at the end means "run again when notes changes".

Rendering [MUST]
Rendering means React figures out what to show on the screen.
It does this when the app first opens, and again when something changes.
Example: you add a note, so React renders again and the new card appears.
It only updates the parts of the page that changed.

Conditional (selective) rendering [MUST]
Showing something only when a condition is true.
isFormOpen && <NoteForm /> show the form only if it is open
notes.length === 0 ? A : B if no notes show A, otherwise B

Lists and key [MUST]
map makes one card for each note.
key is a unique id so React can tell the cards apart.

Events [MUST]
Things the user does: onClick, onChange, onSubmit, onPaste.

Form [MUST]
Boxes where the user types, plus a Save button.
In React, each box's value is kept in state.
event.preventDefault() stops the page reloading when you press Save.

Card [KNOW]
A design word for a small box holding one item. Here, one note is one card.

Window [KNOW]
Not a React term. It is just our name for the big box that holds the cards.
(JavaScript also has a "window" object meaning the browser window.)

Assets [KNOW]
Files such as pictures, icons and fonts. In our project: src/assets.

3. MY FILES

App.jsx Holds the notes. Add, edit, delete and save happen here.
AddButton.jsx The + button.
NoteWindow.jsx The big window.
NoteCard.jsx One note. Also does copying.
NoteMenu.jsx The 3-dot menu.
NoteForm.jsx Popup for adding and modifying. Also handles pasting.
App.css Styling for the app.
index.css Basic styling for the whole page.
main.jsx Starts the app.
index.html The single web page React is put into.
public/ Files served as they are.

How it works:

1. Click +, the form opens.
2. Save adds a new note, or changes the one you are modifying.
3. The notes are shown as cards.
4. Whenever the list changes, it is saved.

5. JAVASCRIPT AND STORAGE

map [MUST] Makes a new list by changing each item.
filter [MUST] Makes a new list keeping only some items. Used to delete.
... (spread) [MUST] Copies the items of a list or object.

sessionStorage [MUST] Saved until the tab is closed.
localStorage [MUST] Stays even after closing the browser.
JSON.stringify [KNOW] Turns a list into text so it can be saved.
JSON.parse [KNOW] Turns that text back into a list.
crypto.randomUUID [KNOW] Makes a unique id.
navigator.clipboard [KNOW] Copies text.

5. CSS WE USED

Flexbox [MUST] Places items in a row or column.
justify-content: space-between title far left, + far right
Grid [KNOW] Arranges the cards in rows and columns.
gap Space between items.
padding Space inside a box.
margin Space outside a box.
border-radius Rounded corners.
position relative and absolute pin the 3 dots to the card corner.
width: max-content, white-space: nowrap stopped the menu words breaking.
scrollbar-width, scrollbar-color change how the scrollbar looks.
scroll-behavior Smooth jumping. Our app does not need it.

6. PACKAGES IN MY PROJECT

A package is ready-made code that someone else wrote and you download.

dependencies (needed to run the app)
react [MUST] The main library: components, state, hooks.
react-dom [MUST] Takes what React describes and puts it on the web page.

devDependencies (needed only while building it)
vite [MUST] Runs the app on your computer and packs it for publishing.
eslint [MUST] A linter: reads your code and warns about likely mistakes.
@vitejs/plugin-react [KNOW]
Lets Vite understand React code and update it as you save.
@eslint/js [SKIP] A starter set of JavaScript rules for ESLint.
eslint-plugin-react-hooks [SKIP]
Warns if hooks are used the wrong way.
eslint-plugin-react-refresh [SKIP]
Warns about code that stops live updates working.
globals [SKIP] Tells ESLint that things like "window" already exist.
@types/react, @types/react-dom [SKIP]
Help the editor suggest React code.

Oxlint is another linter. It is faster, but we chose ESLint.

package.json [KNOW] List of your packages and commands.
package-lock.json [SKIP] Exact versions of everything. Made automatically.
node_modules [KNOW] The downloaded code. Do not edit it. It is not put on
GitHub. "npm install" brings it back.

Inside node_modules (no need to learn):
scheduler Helps React decide when to do its work.
rolldown Vite uses it to bundle your code.

7. OTHER PACKAGES FOR REACT PROJECTS [KNOW]

react-router Multiple pages (good one to learn next)
tailwindcss Styling
@mui/material Ready-made components
lucide-react Icons
react-hook-form Forms
@tanstack/react-query, axios Getting data from a server
zustand, @reduxjs/toolkit Sharing data across the whole app
motion Animations

Next.js is a bigger framework built on React, used instead of a plain Vite setup.
Create React App is old and deprecated. Do not start new projects with it.

8. COMMANDS

Node.js runs JavaScript on your computer. npm comes with it and gets packages.

node -v check Node is installed
npm create vite@latest notes-app -- --template react make a project
npm install download packages
npm run dev start the app (Ctrl + C stops it)
npm list --depth=0 see your packages
code . open this folder in VS Code

Git saves versions of your code. GitHub stores them online.
git init start tracking a folder
git add . choose the changes
git commit -m "message" save a snapshot
git remote add origin URL link to a GitHub repo
git push upload
git pull download

The "LF will be replaced by CRLF" warning is harmless.
.gitignore lists files Git should leave out.

My repo: https://github.com/Nightwolf879/App-notes

9. WHEN SOMETHING BREAKS

- Press F12, open Console, and read the red text.
- "is not defined": a function or variable is missing or misspelled.
- "already been declared": the same thing is written twice, e.g. an import.
- Old behaviour still happening: check the file is saved (Ctrl + S).

10. INTERVIEW QUESTIONS

What is React?
A JavaScript library for building user interfaces with reusable components.

What is a component?
A function that returns a piece of the screen.

State vs props?
State is a component's own memory. Props are given to it by its parent.

What is useState?
A hook that stores a value and updates the screen when it changes.

What is useEffect?
A hook that runs code after rendering. I used it to save notes.

What is conditional rendering?
Showing things only when a condition is true, like my popup form.

Why do lists need a key?
So React can tell the items apart when the list changes.

How does a child change the parent's data?
The parent passes it a function, and the child calls it. Like onDelete.

dependencies vs devDependencies?
Needed to run the app, or only needed to build it.

sessionStorage vs localStorage?
Session storage clears when the tab closes. Local storage stays.

IF YOU REMEMBER ONLY FIVE THINGS
Components, props, state, rendering a list with map, and useEffect.
