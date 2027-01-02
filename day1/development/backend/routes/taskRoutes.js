import express from "express";
import {
  addTask,
  deleteTask,
  getAllTasks,
  updateTask,
  getTask,
} from "../controllers/taskController.js";

const router = express.Router();
router.get("/getAllTasks", getAllTasks);
router.get("/getTask/:id", getTask);
router.post("/addTask", addTask);
router.patch("/updateTask/:id", updateTask);
router.delete("/deleteTask/:id", deleteTask);

export default router;
