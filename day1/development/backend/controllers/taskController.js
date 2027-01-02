import pool from "../config/db.js";

export const getAllTasks = async (req, res) => {
  try {
    const { searchText = "", status } = req.query;

    let query = "SELECT * FROM tasks WHERE title ILIKE $1";
    const values = [`%${searchText}%`];

    // Apply status filter only when provided
    if (status && status !== "All") {
      values.push(status);
      query += ` AND status = $${values.length}`;
    }

    query += " ORDER BY created_at DESC";

    const result = await pool.query(query, values);

    res.status(200).send({
      data: result.rows,
      message: "Tasks fetched successfully",
      status: 200,
    });
  } catch (err) {
    console.error(err.message);

    res.status(500).send({
      message: "Server error",
      status: 500,
    });
  }
};

export const getTask = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query("SELECT * FROM tasks WHERE id = $1", [id]);

    const task = result.rows[0];

    res.status(200).send({
      data: task,
      message: "Task fetched successfully",
      status: 200,
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send({
      message: "Server error",
      status: 500,
    });
  }
};

export const addTask = async (req, res) => {
  try {
    const { title, description, status } = req.body;

    const result = await pool.query(
      "INSERT INTO tasks (title, description, status) VALUES ($1, $2, $3) RETURNING *",
      [title, description, status],
    );

    const task = result.rows[0];

    res.status(201).send({
      data: task,
      message: "Task added successfully",
      status: 201,
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send({
      message: "Server error",
      status: 500,
    });
  }
};

export const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, status } = req.body;

    const result = await pool.query(
      "UPDATE tasks SET title = $1, description = $2, status = $3 WHERE id = $4 RETURNING *",
      [title, description, status, id],
    );

    const task = result.rows[0];

    res.status(200).send({
      data: task,
      message: "Task updated successfully",
      status: 200,
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send({
      message: "Server error",
      status: 500,
    });
  }
};

export const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "DELETE FROM tasks WHERE id = $1 RETURNING *",
      [id],
    );

    const task = result.rows[0];

    res.status(200).send({
      data: task,
      message: "Task deleted successfully",
      status: 200,
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send({
      message: "Server error",
      status: 500,
    });
  }
};
