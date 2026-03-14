import express from "express";
import prisma from "../../prismaClient.js";

const router = express.Router();

// Get all todos for loggedin user
router.get("/", async (req, res) => {
  const todos = await prisma.todo.findMany({
    where: {
      userId: req.userId,
    },
  });

  res.json(todos);
});

// Create todos
router.post("/", async (req, res) => {
  const { task } = req.body;

  const todo = await prisma.todo.create({
    data: {
      task,
      userId: req.userId,
    },
  });

  res.json(todo);
});

// Update todos
router.put("/:id", async (req, res) => {
  const { completed } = req.body;
  const { id } = req.params;

  const updatedTodo = await prisma.todo.update({
    where: {
      id: parseInt(id, 10),
      userId: req.userId,
    },
    data: {
      completed: !!completed,
    },
  });

  res.json(updatedTodo);
});

// Delete todos

router.delete("/:id", async (req, res) => {
  const { id } = req.params;

  await prisma.todo.delete({
    where: {
      id: id,
      userId: req.userId,
    },
  });

  res.json({ message: "Todo deleted" });
});

export default router;
