// CreateArea.jsx
import React, { useState } from "react";
import axios from "axios";

const CreateArea = (props) => {
  const [note, setNote] = useState({ title: "", content: "" });
  const [saving, setSaving] = useState(false);

  function handleChange(e) {
    e.preventDefault();
    const { name, value } = e.target;
    setNote((prev) => ({...prev,[name]: value,}));
  }

   function submitNote(e) {
    e.preventDefault();

    setSaving(true);

    try {
     
      axios.post("http://localhost:3000/create-note", {
        title: note.title,
        content: note.content,
      }); 
      props.onAdd(note);
      setNote({ title: "", content: "" });
    } catch (err) {
      console.error("Error saving note:", err);
      alert("Failed to save note. Check server is running and CORS is enabled.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="mt-8">
      <form
        onSubmit={submitNote}
        //className="relative w-[480px] m-auto  bg-gradient-to-r from-indigo-400 via-indigo-900 to-gray-800 p-4 rounded-lg shadow-lg"
        className="relative w-[480px] m-auto  bg-gradient-to-r bg-[#FAF1E6] p-4 rounded-lg shadow-lg"
      >
        <input
          name="title"
          onChange={handleChange}
          value={note.title}
          placeholder="Title"
          className="w-full border-none p-1 outline-none text-black text-5xl font-inherit mb-2"
        />

        <textarea
          name="content"
          onChange={handleChange}
          value={note.content}
          placeholder="Write Content ..."
          rows="3"
          className="w-full border-none p-1 outline-none text-black text-2xl font-inherit resize-none"
        />

        <button
          type="submit"
          disabled={saving}
          className={`flex justify-center font-bold text-6xl absolute right-6 bottom-[-40px] bg-[#271A58] text-white w-20 h-20 rounded-full shadow-lg  `}
        >+
        </button>
      </form>
    </div>
  );
};

export default CreateArea;
