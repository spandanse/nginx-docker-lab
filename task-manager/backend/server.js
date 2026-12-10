const express = require("express");
const pool = require("./db");
require("dotenv").config();

const app = express();

app.use(express.json());

// GET all tasks
app.get("/api/tasks", async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT * FROM tasks ORDER BY id ASC"
        );

        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch tasks" });
    }
});

// GET one task
app.get("/api/tasks/:id", async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT * FROM tasks WHERE id = $1",
            [req.params.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: "Task not found" });
        }

        res.json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch task" });
    }
});

// CREATE task
app.post("/api/tasks", async (req, res) => {
    try {
        const { title } = req.body;

        if (!title || !title.trim()) {
            return res.status(400).json({ error: "Title is required" });
        }

        const result = await pool.query(
            "INSERT INTO tasks (title) VALUES ($1) RETURNING *",
            [title.trim()]
        );

        res.status(201).json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: "Failed to create task" });
    }
});

// UPDATE task
app.put("/api/tasks/:id", async (req, res) => {
    try {
        const { title, completed } = req.body;

        if (typeof title !== "string" || !title.trim() ||
            typeof completed !== "boolean") {
            return res.status(400).json({
                error: "Valid title and completed status are required"
            });
        }

        const result = await pool.query(
            `UPDATE tasks
             SET title = $1, completed = $2
             WHERE id = $3
             RETURNING *`,
            [title.trim(), completed, req.params.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: "Task not found" });
        }

        res.json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: "Failed to update task" });
    }
});

// DELETE task
app.delete("/api/tasks/:id", async (req, res) => {
    try {
        const result = await pool.query(
            "DELETE FROM tasks WHERE id = $1 RETURNING *",
            [req.params.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: "Task not found" });
        }

        res.json({ message: "Task deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: "Failed to delete task" });
    }
});

const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || "127.0.0.1";

app.listen(PORT, HOST, () => {
    console.log(`Task Manager backend running on ${HOST}:${PORT}`);
});