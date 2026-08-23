import { projectModel } from "../models/projectModel.js";

export async function projectMiddleware(req, res, next) {
  try {
    const projectName = req.params.projectName;
    const userId = req.userId;

    const project = await projectModel.findOne({
      projectName,
      $or: [{ owner: userId }, { assignedUsers: userId }],
    });

    if (!project) {
      return res.status(404).json({
        message: `Project '${projectName}' does not exist or you lack authorization`,
      });
    }

    req.project = project;
    next();
  } catch (error) {
    res.status(500).json({
      error: error.message || "Something went wrong while fetching project",
    });
  }
}
