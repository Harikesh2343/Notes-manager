import { useState, useEffect } from "react";
import axios from "axios";
import Header from "./Component/Header";
import Footer from "./Component/Footer";
import Note from "./Component/Note";
import CreateArea from "./Component/CreateArea";
import Sidebar from "./Component/Sidebar";

const colors = [
  "bg-[#FDCB59]",
  "bg-[#FF7F66]",
  "bg-[#B8E986]",
  "bg-[#9975E0]",
  "bg-[#C3F08D]",
];

export default function App() {
  const [notes, setNotes] = useState([]);

  // ✅ Load notes from backend and assign colors
  useEffect(() => {
    axios
      .get("http://localhost:3000/notes")
      .then((res) => {
        const notesWithColors = res.data.map((note) => ({
          ...note,
          color:
            note.color ||
            colors[Math.floor(Math.random() * colors.length)],
        }));
        setNotes(notesWithColors);
      })
      .catch((err) => console.error("Failed to load notes", err));
  }, []);

  // ✅ Add note with random color
  function addNote(newNote) {
    const randomColor =
      colors[Math.floor(Math.random() * colors.length)];

    setNotes((prev) => [
      ...prev,
      { ...newNote, color: randomColor },
    ]);
  }

  // ✅ Delete note
  function deleteNote(id) {
    setNotes((prev) => prev.filter((_, index) => index !== id));
  }

  // ✅ Edit note (color preserved)
  function editNote(id, newTitle, newContent) {
    setNotes((prev) =>
      prev.map((note, index) =>
        index === id
          ? { ...note, title: newTitle, content: newContent }
          : note
      )
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="flex min-h-screen">
        <Sidebar />

        <div className="flex-1 flex flex-col">
          <Header />

          <main className="flex-1 px-6">
            <CreateArea onAdd={addNote} />

            {/* ✅ SIDE BY SIDE NOTES */}
            <div className="flex flex-wrap items-start gap-6 mt-8">
              {notes.map((noteItem, index) => (
                <Note
                  key={index}
                  id={index}
                  title={noteItem.title}
                  content={noteItem.content}
                  color={noteItem.color}
                  onDelete={deleteNote}
                  onEdit={editNote}
                />
              ))}
            </div>
          </main>

          <Footer />
        </div>
      </div>
    </div>
  );
}
