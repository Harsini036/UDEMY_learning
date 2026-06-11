import { useState, useEffect } from "react";

const initialNotes = [
  {
    id: 121,
    title: "Note 1",
    content:
      " Don't forget the meeting at 2 PM tomorrow. Pick up groceries on your way home.Happy anniversary, love you always!",
  },
  { id: 122, title: "Note 2", content: "Second Note" },
  { id: 123, title: "Note 3", content: "third note" },
];

export default function App() {
  //const notes = initialNotes;
  const [showAbout, setShowAbout] = useState(true);
  const [notes, setAddNotes] = useState(function () {
    const storedValue = localStorage.getItem("notes");
    console.log(storedValue);
    return storedValue ? JSON.parse(storedValue) : initialNotes;
  });

  const [addNote, setAddNote] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  function handleCloseAbout() {
    setShowAbout((showAbout) => !showAbout);
  }

  function handleShowAddNote() {
    setAddNote((addNote) => !addNote);
  }

  function handleAddNotes(newNote) {
    setAddNotes((notes) => [...notes, newNote]);
    //console.log("newNote added " + newNote);
    //console.log(newNote.content);
  }

  function handleDeleteNote(id) {
    setAddNotes((notes) => notes.filter((note) => note.id !== id));
  }

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  return (
    <div className="app">
      <Header />
      {showAbout && <About onHide={handleCloseAbout} />}
      <NoteList notes={notes} onDeleteNote={handleDeleteNote} />
      {!addNote && <Button addNote={addNote} onAddNote={handleShowAddNote} />}
      {addNote && (
        <ComposeNote
          title={title}
          content={content}
          onAddTitle={setTitle}
          onAddContent={setContent}
          onAddNewNote={handleAddNotes}
          onCloseCompose={handleShowAddNote}
        />
      )}
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <div className="header">
      <h1> 🧾 Quick Notes 📒</h1>
    </div>
  );
}

function About({ onHide }) {
  return (
    <div className="about">
      <h2>About Quick Notes</h2>
      <p>
        Quick Notes is your go-to app for lightning-fast note-taking. With its
        user-friendly interface and instant access, you can effortlessly capture
        ideas, tasks, and reminders. Whether you're in a meeting or on the move,
        Quick Notes ensures you never miss a beat. Seamlessly sync your notes
        across all your devices for unparalleled convenience. Simplify your life
        with Quick Notes – where efficiency meets simplicity.
      </p>
      <button className="btn" onClick={onHide}>
        Hide about us
      </button>
    </div>
  );
}

function NoteList({ notes, onDeleteNote }) {
  return (
    <div className="notes">
      {notes.map((note) => (
        <Note note={note} key={note.id} onDeleteNote={onDeleteNote} />
      ))}
    </div>
  );
}

function Note({ note, onDeleteNote }) {
  return (
    <div className="note">
      <div className="right">
        <button className="closeNote" onClick={() => onDeleteNote(note.id)}>
          &times;
        </button>
      </div>
      <h3>{note.title}</h3>

      <p>{note.content}</p>
    </div>
  );
}

function ComposeNote({
  title,
  content,
  onAddTitle,
  onAddContent,
  onAddNewNote,
  onCloseCompose,
}) {
  function handleCompose(e) {
    e.preventDefault();
    //console.log(e);
    if (!title || !content) return;
    const id = crypto.randomUUID();
    //console.log(content);
    const newNote = { id: id, title: title, content: content };
    //console.log(newNote);

    onAddNewNote(newNote);

    onAddTitle("");
    onAddContent("");
    onCloseCompose();
  }
  return (
    <div className="compose">
      <div className="right">
        <button className="closeNote1" onClick={onCloseCompose}>
          &times;
        </button>
      </div>
      <h3>Click here to add on a note...📒</h3>
      <br />
      <form action="post" onSubmit={handleCompose}>
        <label>Title</label>
        <br />
        <input
          type="text"
          placeholder="Note title..."
          value={title}
          onChange={(e) => onAddTitle(e.target.value)}
        />

        <br />
        <br />
        <label>Content</label>
        <br />
        <textarea
          name=""
          id=""
          cols="40"
          rows="3"
          placeholder="Note content"
          value={content}
          onChange={(e) => onAddContent(e.target.value)}
        />

        <br />
        <br />
        <button className="btn1">Compose</button>
      </form>
    </div>
  );
}

function Button({ onAddNote }) {
  return (
    <div className="center">
      <button className="btn" onClick={onAddNote}>
        Compose Note
      </button>
    </div>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <p>Made with ❣️ from harsh</p>
    </footer>
  );
}
