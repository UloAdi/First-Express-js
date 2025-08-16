const express = require("express");
const {
  CreateTask,
  GetAllTask,
  GetSingleTask,
  UpdateSingleTask,
  DeleteSingleTask,
  CreateNewTask,
} = require("../controllers/TaskController");

const router = express.Router();
router.post("/", CreateTask);
router.post("/y", CreateNewTask);
router.get("/", GetAllTask);
router.get("/:id", GetSingleTask);
router.put("/:id", UpdateSingleTask);
router.delete("/:id", DeleteSingleTask);

module.exports = router;
