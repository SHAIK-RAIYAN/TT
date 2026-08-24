import { projectModel } from "../models/projectModel.js";
import { taskModel } from "./../models/taskModel.js";

async function getUserProjects(req, res) {
  try {
    const userId = req.userId;
    const projects = await projectModel
      .find({
        $or: [{ owner: userId }, { assignedUsers: userId }],
      })
      .populate("owner", "username -_id")
      .populate("assignedUsers", "username -_id")
      .select("-__v")
      .lean();

    const formattedProjects = projects.map((project) => {
      return {
        _id: project._id,
        projectName: project.projectName,
        owner: project.owner.username,
        assignedUsers: project.assignedUsers.map((user) => user.username),
        createdAt: project.createdAt,
      };
    });

    res.locals.audit = {
      action: "READ",
      resourceId: userId,
      resourceType: "USER",
      actorId: userId,
    };

    res.status(200).json(formattedProjects);
  } catch (error) {
    res.status(500).json({ message: error.message || "Something went wrong" });
  }
}

async function addProject(req, res) {
  try {
    const userId = req.userId;
    const userRole = req.role;
    const { projectName, assignedUsers = [] } = req.body;

    if (!projectName) {
      return res.status(400).json({ message: "Project name is Required" });
    }

    if (assignedUsers.length > 0 && userRole !== "MANAGER") {
      return res
        .status(403)
        .json({ message: "Insufficient privileges to assign users" });
    }

    const projectExists = await projectModel.findOne({
      projectName,
      owner: userId,
    });

    if (projectExists) {
      return res.status(400).json({
        message: `Project with name '${projectExists.projectName}' already exists`,
      });
    }

    const newProject = await projectModel.create({
      projectName,
      owner: userId,
      assignedUsers: userRole === "MANAGER" ? assignedUsers : [],
    });

    res.locals.audit = {
      action: "CREATE",
      resourceId: newProject._id,
      resourceType: "PROJECT",
      actorId: userId,
    };

    return res.status(201).json({ message: "Project created Successfully" });
  } catch (error) {
    res.status(500).json({
      error:
        error.message || "Something went wrong, when creating the Project.",
    });
  }
}

async function assignProjectUsers(req, res) {
  try {
    if (req.role !== "MANAGER") {
      return res
        .status(403)
        .json({ message: "Unauthorized. Manager role required." });
    }

    const { assignedUsers } = req.body;
    const project = req.project;

    if (project.owner.toString() !== req.userId) {
      return res.status(403).json({
        message: "Only the project owner can assign users to this Project.",
      });
    }

    project.assignedUsers = assignedUsers;
    await project.save();

    res.locals.audit = {
      action: "ASSIGN",
      resourceId: project._id,
      resourceType: "PROJECT",
      actorId: req.userId,
    };

    return res
      .status(200)
      .json({ message: "Successfully assigned the users for the project." });
  } catch (error) {
    res.status(500).json({ error: error.message || "Assigning users failed." });
  }
}

async function getProject(req, res) {
  try {
    const project = req.project;

    await project
      .populate("owner", "username -_id")
      .populate("assignedUsers", "username -_id");

    const formattedProject = {
      _id: project._id,
      projectName: project.projectName,
      owner: project.owner.username,
      assignedUsers: project.assignedUsers.map((u) => u.username),
      createdAt: project.createdAt,
    };

    res.locals.audit = {
      action: "READ",
      resourceId: project._id,
      resourceType: "PROJECT",
      actorId: req.userId,
    };

    return res.status(200).json(formattedProject);
  } catch (error) {
    res.status(500).json({ error: error.message || "Something went wrong" });
  }
}

async function updateProject(req, res) {
  try {
    const userId = req.userId;
    const projectName = req.params.projectName;
    const newProjectName = req.body.projectName;
    const project = req.project;

    if (project.owner.toString() !== userId) {
      return res.status(403).json({
        message: "Only the project owner can change the project details.",
      });
    }

    const updatedProject = await projectModel.findOneAndUpdate(
      { _id: project._id },
      { projectName: newProjectName },
      { runValidators: true, new: true },
    );

    res.locals.audit = {
      action: "UPDATE",
      resourceId: updatedProject._id,
      resourceType: "PROJECT",
    };

    return res
      .status(200)
      .json({ message: "Project name updated Successfully" });
  } catch (error) {
    res.status(500).json({
      error:
        error.message || "Something went wrong, while updating project name.",
    });
  }
}

async function deleteProject(req, res) {
  try {
    const projectId = req.project._id;
    const userId = req.userId;

    if (req.project.owner.toString() !== userId) {
      return res
        .status(403)
        .json({ message: "Only the project owner can delete the project." });
    }

    await projectModel.deleteOne({ _id: projectId });
    await taskModel.deleteMany({ projectId });

    res.locals.audit = {
      action: "DELETE",
      resourceId: projectId,
      resourceType: "PROJECT",
    };

    res.status(200).json({ message: "Project deleted Successfully" });
  } catch (error) {
    res.status(500).json({
      error: error.message || "Something Went Wrong While deleting Project ",
    });
  }
}

export {
  addProject,
  assignProjectUsers,
  deleteProject,
  getProject,
  getUserProjects,
  updateProject,
};
