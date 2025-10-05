// import express from 'express';
// import cors from 'cors';
// import dotenv from 'dotenv';

// dotenv.config();

// const app = express();
// app.use(cors());
// app.use(express.json());

// const PORT = process.env.PORT || 3000;

// const authors = [
//   { id: 1, name: 'J. K. Rowling', bio: 'British author' },
//   { id: 2, name: 'George Orwell', bio: 'English novelist' },
// ];

// const books = [
//   { id: 1, title: 'Harry Potter and the Philosopher\'s Stone', publishedYear: 1997, authorId: 1 },
//   { id: 2, title: '1984', publishedYear: 1949, authorId: 2 },
//   { id: 3, title: 'Animal Farm', publishedYear: 1945, authorId: 2 },
// ];

// app.get('/health', (_req, res) => res.json({ status: 'ok' }));

// app.get('/books', (_req, res) => {

//   const enriched = books.map(b => ({
//     ...b,
//     author: authors.find(a => a.id === b.authorId) || null,
//   }));
//   res.json(enriched);
// });

// app.get('/author/:id', (req, res) => {
//   const id = Number(req.params.id);
//   const author = authors.find(a => a.id === id);
//   if (!author) return res.status(404).json({ error: 'Author not found' });

//   const authoredBooks = books.filter(b => b.authorId === id);
//   res.json({ ...author, books: authoredBooks });
// });

// app.listen(PORT, () => {
//   console.log(`API listening on http://localhost:${PORT}`);
// });