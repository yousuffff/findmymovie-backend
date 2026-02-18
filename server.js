import express from "express";
import axios from "axios";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());

const PORT = 5000;
// const TMDB_TOKEN = import.meta.env.VITE_TMDB_TOKEN;
const TMDB_TOKEN = process.env.TMDB_TOKEN;

// Search or Discover Movies
app.get("/api/movies", async (req, res) => {
  try {
    const { query, page = 1 } = req.query;

    const url = query
      ? `https://api.themoviedb.org/3/search/movie?query=${query}&page=${page}`
      : `https://api.themoviedb.org/3/discover/movie?page=${page}`;

    const response = await axios.get(url, {
      headers: {
        Authorization: `Bearer ${TMDB_TOKEN}`,
      },
    });

    res.json(response.data);
  } catch (error) {
    console.log("MESSAGE:", error.message);
    console.log("CODE:", error.code);
    console.log("STACK:", error.stack);
    res.status(500).json({ error: "Failed to fetch movies" });
  }
});

// Movie Details
app.get("/api/movie/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const response = await axios.get(
      `https://api.themoviedb.org/3/movie/${id}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.TMDB_TOKEN}`,
        },
      },
    );

    res.json(response.data);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: "Failed to fetch movie details" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
