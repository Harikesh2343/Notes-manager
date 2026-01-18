// import { useState } from "react";
// import axios from "axios";
// import { Trash2, Pencil, Save, X } from "lucide-react";

// const Note = (props) => {
//   const [deleting, setDeleting] = useState(false);
//   const [editing, setEditing] = useState(false);
//   const [title, setTitle] = useState(props.title);
//   const [content, setContent] = useState(props.content);

//   async function handleDelete() {
//     setDeleting(true);
//     try {
//       await axios.post("http://localhost:3000/delete-note", {
//         title: props.title,
//       });
//       props.onDelete(props.id);
//     } catch (err) {
//       alert("Delete failed");
//     } finally {
//       setDeleting(false);
//     }
//   }

//   async function handleSave() {
//     try {
//       await axios.post("http://localhost:3000/update-note", {
//         oldTitle: props.title,
//         newTitle: title,
//         content: content,
//       });

//       props.onEdit(props.id, title, content);
//       setEditing(false);
//     } catch (err) {
//       alert("Update failed");
//     }
//   }

//   return (
//     <div
//       className="
//         bg-gradient-to-r from-gray-900 via-indigo-900 to-indigo-400
//         rounded-lg shadow-md shadow-red p-3 w-[250px] m-4 h-[300px]
//         text-white
//         animate-float
//         hover:-translate-y-3 hover:shadow-2xl
//         transition-all duration-300 ease-in-out
//         active:scale-95
//       "
//     >
//       {editing ? (
//         <>
//           <input
//             className="w-full mb-2 p-1 rounded text-white"
//             value={title}
//             onChange={(e) => setTitle(e.target.value)}
//           />

//           <textarea
//             className="w-full text-white p-1 rounded"
//             rows="4"
//             value={content}
//             onChange={(e) => setContent(e.target.value)}
//           />

//           <div className="flex text-white justify-end gap-2 mt-2">
//             <button
//               onClick={handleSave}
//               className="hover:scale-110 transition"
//             >
//               <Save />
//             </button>

//             <button
//               onClick={() => setEditing(false)}
//               className="hover:scale-110 transition"
//             >
//               <X />
//             </button>
//           </div>
//         </>
//       ) : (
//         <>
//           <h1 className="text-2xl mb-1">{props.title}</h1>

//           <p className="whitespace-pre-wrap break-words mb-2">
//             {props.content}
//           </p>

//           <div className="flex justify-end gap-3 mt-2">
//             <button
//               onClick={() => setEditing(true)}
//               className="hover:scale-110 transition"
//             >
//               <Pencil />
//             </button>

//             <button
//               onClick={handleDelete}
//               disabled={deleting}
//               className="hover:scale-110 transition disabled:opacity-60"
//             >
//               <Trash2 />
//             </button>
//           </div>
//         </>
//       )}
//     </div>
//   );
// };

// export default Note;

import { useState } from "react";
import axios from "axios";
import { Trash2, Pencil, Save, X } from "lucide-react";

const Note = (props) => {
  const [deleting, setDeleting] = useState(false);
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(props.title);
  const [content, setContent] = useState(props.content);

  async function handleDelete() {
    setDeleting(true);
    try {
      await axios.post("http://localhost:3000/delete-note", {
        title: props.title,
      });
      props.onDelete(props.id);
    } catch (err) {
      alert("Delete failed");
    } finally {
      setDeleting(false);
    }
  }

  async function handleSave() {
    try {
      await axios.post("http://localhost:3000/update-note", {
        oldTitle: props.title,
        newTitle: title,
        content: content,
      });

      props.onEdit(props.id, title, content);
      setEditing(false);
    } catch (err) {
      alert("Update failed");
    }
  }

  return (
    <div
      className={`
        bg-gradient-to-r ${props.color}
        rounded-lg shadow-md p-4
        w-[250px] h-[300px]
        text-black
        hover:-translate-y-2 hover:shadow-xl
        transition-all duration-300
      `}
    >
      {editing ? (
        <>
          <input
            className="w-full mb-2 p-1 rounded border"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            className="w-full p-1 rounded border resize-none h-[150px]"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />

          <div className="flex justify-end gap-3 mt-2">
            <button onClick={handleSave}>
              <Save />
            </button>
            <button onClick={() => setEditing(false)}>
              <X />
            </button>
          </div>
        </>
      ) : (
        <>
          <h1 className="text-xl font-bold mb-1 truncate">
            {props.title}
          </h1>

          <p className="text-sm break-words whitespace-pre-wrap overflow-y-auto h-[180px]">
            {props.content}
          </p>

          <div className="flex justify-end gap-3 mt-2">
            <button onClick={() => setEditing(true)}>
              <Pencil />
            </button>

            <button
              onClick={handleDelete}
              disabled={deleting}
              className="disabled:opacity-50"
            >
              <Trash2 />
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Note;
