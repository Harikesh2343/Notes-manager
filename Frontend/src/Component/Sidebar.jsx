import {
  LayoutDashboard,
  ClipboardList,
  CheckSquare,
  MessageCircle,
  PlusIcon,
  MoreVertical,
  ChevronLast,
  ChevronFirst,
  ChevronDown,
  ChevronRight,
} from "lucide-react";
import { useContext, createContext, useState } from "react";
import axios from "axios";

const SidebarContext = createContext();

export default function Sidebar() {
  const [expanded, setExpanded] = useState(true);
  const [showCompleted, setShowCompleted] = useState(false);
  const [titles, setTitles] = useState([]);

  async function toggleCompleted() {
    if (!showCompleted) {
      try {
        const res = await axios.get("http://localhost:3000/note-titles");
        setTitles(res.data);
      } catch (err) {
        console.error("Failed to load titles", err);
      }
    }
    setShowCompleted((prev) => !prev);
  }

  return (
    <aside className="h-screen">
      <nav
        className={`h-full flex flex-col bg-[#FAF1E6] border-r shadow-sm transition-all duration-300 ${
          expanded ? "w-64" : "w-18"
        }`}
      >
        {/* Logo & Toggle */}
        <div className="p-4 pb-2 flex justify-between items-center">
          <h1
            className={`text-xl font-bold text-indigo-600 overflow-hidden transition-all ${
              expanded ? "w-32" : "w-0"
            }`}
          >
            Notes
          </h1>

          <button
            onClick={() => setExpanded((prev) => !prev)}
            className="p-1.5 rounded-lg bg-indigo-500 hover:bg-gray-200"
          >
            {expanded ? <ChevronFirst size={20} /> : <ChevronLast size={20} />}
          </button>
        </div>

        {/* Menu */}
        <SidebarContext.Provider value={{ expanded }}>
          <ul className="flex-1 px-2 space-y-1">
            <SidebarItem icon={<LayoutDashboard size={20} />} text="Dashboard" active />
            <SidebarItem icon={<ClipboardList size={20} />} text="Tasks" />

            {/* ✅ COMPLETED (PARENT) */}
            <SidebarItem
              icon={<CheckSquare size={25} />}
              text="Completed"
              rightIcon={showCompleted ? <ChevronDown size={29} /> : <ChevronRight size={25} />}
              onClick={toggleCompleted}
            />

            {/* ✅ CHILD TITLES */}
            {showCompleted &&
              titles.map((title, index) => (
                <li
                  key={index}
                  className={`ml-10 py-1 px-2 text-md text-gray-300 rounded cursor-pointer hover:bg-indigo-600 transition-all ${
                    expanded ? "block" : "hidden"
                  }`}
                >
                  {title}
                </li>
              ))}

            <SidebarItem icon={<PlusIcon size={20} />} text="Add Notes" />
            <SidebarItem icon={<MessageCircle size={20} />} text="Messages" alert />
          </ul>
        </SidebarContext.Provider>

        {/* Profile */}
        <div className="border-t p-3 flex items-center">
          <div
            className={`flex justify-between items-center overflow-hidden transition-all ${
              expanded ? "w-40 ml-3" : "w-0"
            }`}
          >
            <div className="leading-4">
              <h4 className="font-semibold text-white">Harikesh</h4>
              <span className="text-xs text-gray-500">
                harikesh2343@gmail.com
              </span>
            </div>
            <MoreVertical size={18} />
          </div>
        </div>
      </nav>
    </aside>
  );
}

/* ---------------- Sidebar Item ---------------- */

function SidebarItem({ icon, text, active, alert, onClick, rightIcon }) {
  const { expanded } = useContext(SidebarContext);

  return (
    <li
      onClick={onClick}
      className={`relative flex items-center justify-between py-2 px-3 rounded-md cursor-pointer transition-all group
        ${
          active
            ? "bg-indigo-100 text-indigo-700 font-semibold"
            : "text-gray-600 hover:bg-gray-100"
        }`}
    >
      <div className="flex items-center gap-3">
        {icon}

        <span
          className={`overflow-hidden transition-all ${
            expanded ? "w-40" : "w-0"
          }`}
        >
          {text}
        </span>
      </div>

      {expanded && rightIcon}

      {alert && (
        <span className="absolute right-2 w-2 h-2 rounded-full bg-indigo-500" />
      )}

      {!expanded && (
        <div className="absolute left-full ml-3 px-2 py-1 text-sm rounded-md bg-indigo-100 text-indigo-700 opacity-0 group-hover:opacity-100 transition-all">
          {text}
        </div>
      )}
    </li>
  );
}
