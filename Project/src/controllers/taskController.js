import mongoose from "mongoose";
import { taskModel } from "./../models/taskModel.js";

async function getProjectTasks(req, res) {
  try {
    const projectId = req.project._id;
    const tasks = await taskModel
      .find({ projectId })
      .populate("projectId", "projectName -_id")
      .populate("assigneeId", "username -_id")
      .select("-__v")
      .lean();

    const formattedTasks = tasks.map((task) => {
      return {
        _id: task._id,
        title: task.title,
        description: task.description,
        completed: task.completed,
        projectName: task.projectId.projectName,
        assignee: task.assigneeId.username,
        createdAt: task.createdAt,
        updatedAt: task.updatedAt,
      };
    });

    res.locals.audit = {
      action: "READ",
      resourceId: projectId,
      resourceType: "PROJECT",
    };

    res.status(200).json(formattedTasks);
  } catch (error) {
    res.status(500).json({ message: error.message || "Something went wrong" });
  }
}

async function addNewTask(req, res) {
  try {
    const { title, description, assigneeId } = req.body;
    const project = req.project;

    if (assigneeId && req.role !== "MANAGER") {
      return res
        .status(403)
        .json({ message: "Task assignment requires MANAGER role." });
    }

    if (
      assigneeId &&
      !project.assignedUsers.includes(assigneeId) &&
      project.owner.toString() !== assigneeId
    ) {
      return res.status(400).json({
        message: "Target assignee is not authorized on this project scope.",
      });
    }

    const isTaskExists = await taskModel.findOne({
      title,
      description,
      projectId: project._id,
    });

    if (isTaskExists) {
      return res.status(400).json({ message: "Task is already added" });
    }

    const newTask = {
      title,
      description,
      completed: false,
      projectId: project._id,
      assigneeId: assigneeId || null,
    };

    const createdTask = await taskModel.create(newTask);

    res.locals.audit = {
      action: "CREATE",
      resourceId: createdTask._id,
      resourceType: "TASK",
    };

    res.status(201).json({ message: `Task added Successfully` });
  } catch (error) {
    res.status(500).json({
      message: error.message || "Something went wrong, While adding new Task.",
    });
  }
}

async function updateTask(req, res) {
  try {
    const { title, description, completed, assigneeId } = req.body;
    const projectId = req.project._id;
    const taskId = req.params.taskId;

    if (!mongoose.isValidObjectId(taskId)) {
      return res.status(400).json({ message: "Invalid Task Id" });
    }

    if (assigneeId && req.role !== "MANAGER") {
      return res.status(403).json({
        message: "Task update needs MANAGER role.",
      });
    }

    const updateTaskPayload = {};
    if (title !== undefined && title !== null) updateTaskPayload.title = title;
    if (description !== undefined && description !== null)
      updateTaskPayload.description = description;
    if (completed !== undefined && completed !== null)
      updateTaskPayload.completed = completed;
    if (assigneeId !== undefined) updateTaskPayload.assigneeId = assigneeId;

    const task = await taskModel.findOneAndUpdate(
      {
        _id: taskId,
        projectId,
      },
      { $set: updateTaskPayload },
      { runValidators: true },
    );

    if (!task) {
      return res.status(400).json({ message: "Task does not exists" });
    }

    res.locals.audit = {
      action: "UPDATE",
      resourceId: taskId,
      resourceType: "TASK",
    };

    res.status(200).json({ message: "Task updated Successfully" });
  } catch (error) {
    res.status(500).json({
      error: error.message || "Something went wrong while updating the task",
    });
  }
}

async function deleteTask(req, res) {
  try {
    const projectId = req.project._id;
    const taskId = req.params.taskId;

    if (!mongoose.isValidObjectId(taskId)) {
      return res.status(400).json({ message: "Invalid task Id" });
    }

    await taskModel.findOneAndDelete({
      _id: taskId,
      projectId,
    });

    res.locals.audit = {
      action: "DELETE",
      resourceId: taskId,
      resourceType: "TASK",
    };

    res.status(200).json({ message: "Task deleted Successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message || "Something went wrong" });
  }
}

export { addNewTask, deleteTask, getProjectTasks, updateTask };
