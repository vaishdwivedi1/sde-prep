import express from "express";
import tasksRoutes from "./routes/taskRoutes.js";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./config/db.js";
import createTasksTableQuery from "./data/createTable.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

app.use("/api/tasks", tasksRoutes);

// Test database connection
app.get("/api/health", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");

    res.status(200).json({
      success: true,
      message: "PostgreSQL connected successfully",
      time: result.rows[0].now,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Database connection failed",
    });
  }
});

app.listen(8080, () => {
  createTasksTableQuery();
  console.log("Server is running on port 8080");
});
