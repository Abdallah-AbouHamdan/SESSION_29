import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY
);

app.get("/health", async (req, res) => {
  try {
    const { data, error } = await supabase.from("Author").select("id").limit(1);
    if (error) throw error;
    res.json({ status: "ok", db: "connected" });
  } catch (err) {
    res.status(500).json({ status: "ok", db: "not-connected", error: err.message });
  }
});


app.get("/books", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("Book")
      .select("id, title, publishedYear, author:Author(id, name, bio)")
      .order("id", { ascending: true });

    if (error) throw error;
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

app.get("/author/:id", async (req, res) => {
  try {
    const authorId = Number(req.params.id);


    const { data: author, error: authorError } = await supabase
      .from("Author")
      .select("id, name, bio")
      .eq("id", authorId)
      .single();

    if (authorError) throw authorError;
    if (!author) return res.status(404).json({ error: "Author not found" });


    const { data: books, error: booksError } = await supabase
      .from("Book")
      .select("id, title, publishedYear, authorId")
      .eq("authorId", authorId);

    if (booksError) throw booksError;

    res.json({ ...author, books });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

app.listen(PORT, () => {
  console.log(`API listening on http://localhost:${PORT}`);
});