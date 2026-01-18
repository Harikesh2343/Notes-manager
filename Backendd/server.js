import fs from "fs";
import path from "path";
import express from "express";
import cors from "cors";

const app = express();
const PORT = 3000;
const NOTES = path.join(process.cwd(), "notes");

app.use(cors());
app.use(express.json());

if (!fs.existsSync(NOTES)) {
  fs.mkdirSync(NOTES, { recursive: true });
}


const sanitizeTitleToFilename = (title) =>
  title
    .trim()
    .replace(/[/\\?%*:|"<>]/g, "_")
    .replace(/\s+/g, "_")
    .slice(0, 200);

const getFilePath = (title) =>
  path.join(NOTES, sanitizeTitleToFilename(title) + ".txt");


app.get("/", (_req, res) => {
  res.send("✅ Notes server running");
});


app.get("/notes", (_req, res) => {
  fs.readdir(NOTES, (err, files) => {
    if (err) {
      return res.status(500).json({ error: "Failed to read notes" });
    }

    const notes = files.map((file) => {
      const content = fs.readFileSync(
        path.join(NOTES, file),
        "utf-8"
      );

      return {
        title: file.replace(".txt", "").replace(/_/g, " "),
        content,
      };
    });

    res.json(notes);
  });
});


app.post("/create-note", (req, res) => {
  const { title, content } = req.body;

  if (!title || !content) {
    return res.status(400).json({ error: "Title and content required" });
  }

  fs.writeFile(getFilePath(title), content, (err) => {
    if (err) {
      return res.status(500).json({ error: "Failed to save note" });
    }
    res.json({ message: "Note created" });
  });
});

app.post("/update-note", (req, res) => {
  const { oldTitle, newTitle, content } = req.body;

  if (!oldTitle || !newTitle || !content) {
    return res.status(400).json({ error: "All fields required" });
  }

  const oldPath = getFilePath(oldTitle);
  const newPath = getFilePath(newTitle);

  const save = () =>
    fs.writeFile(newPath, content, (err) => {
      if (err) {
        return res.status(500).json({ error: "Update failed" });
      }
      res.json({ message: "Note updated" });
    });

  if (oldPath !== newPath) {
    fs.rename(oldPath, newPath, (err) => {
      if (err) {
        return res.status(404).json({ error: "Note not found" });
      }
      save();
    });
  } else {
    save();
  }
});

app.post("/delete-note", (req, res) => {
  const { title } = req.body;

  if (!title) {
    return res.status(400).json({ error: "Title required" });
  }

  fs.unlink(getFilePath(title), (err) => {
    if (err) {
      return res.status(404).json({ error: "Note not found" });
    }
    res.json({ message: "Note deleted" });
  });
});

app.get("/note-titles", (_req, res) => {
  fs.readdir(NOTES, (err, files) => {
    if (err) {
      return res.status(500).json({ error: "Failed to read notes" });
    }

    const titles = files.map((file) =>
      file.replace(".txt", "").replace(/_/g, " ")
    );

    res.json(titles);
  });
});


app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
