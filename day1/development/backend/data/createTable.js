import pool from "../config/db.js";

const createTasksTableQuery = async () => {
  const query = `
CREATE TABLE IF NOT EXISTS tasks (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    status VARCHAR(50) DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
`;

  try {
    await pool.query(query);
    console.log("Tasks table created successfully");
  } catch (err) {
    console.error("Error creating tasks table:", err.message);
  }
};

export default createTasksTableQuery;
