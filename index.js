import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import db from "./config/db.js";
import axios from "axios";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const GITHUB_API = process.env.GITHUB_API;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "GitHub Profile Analyzer API",
  });
});

app.get("/analyze/:username", async (req, res) => {
  try {
    const response = await axios.get(
      `https://api.github.com/users/${req.params.username}`
    );

    const { login, followers, following, public_repos } = response.data;

    const sql =
      "INSERT INTO github_profiles (username, followers, following, public_repos) VALUES (?, ?, ?, ?)";

    db.query(
      sql,
      [login, followers, following, public_repos],
      (err, result) => {
        if (err) {
          return res.status(500).json({
            message: err.message,
          });
        }

        res.json({
          success: true,
          message: "Profile stored successfully",
          data: {
            username: login,
            followers,
            following,
            public_repos,
          },
        });
      }
    );
  } catch (error) {
    res.status(404).json({
      success: false,
      message: "GitHub user not found",
    });
  }
});

app.get("/profiles", (req, res) => {
  const sql = "SELECT * FROM github_profiles";

  db.query(sql, (err, result) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }

    res.json({
      success: true,
      data: result,
    });
  });
});

app.get("/profiles/:username", (req, res) => {
  const sql = "SELECT * FROM github_profiles WHERE username = ?";

  db.query(sql, [req.params.username], (err, result) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }

    if (result.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Profile not found",
      });
    }

    res.json({
      success: true,
      data: result[0],
    });
  });
});
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
