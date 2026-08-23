import { auditModel } from "../models/auditModel.js";

export function auditMiddleware(req, res, next) {
  res.on("finish", async () => {
    if (!res.locals.audit) return;

    const {
      actorId,
      action,
      resourceId,
      resourceType,
      success = true,
    } = res.locals.audit;

    try {
      await auditModel.create({
        actor: actorId || req.userId,
        action,
        resource: {
          id: resourceId,
          type: resourceType,
        },
        request: {
          method: req.method,
          path: req.originalUrl,
        },
        result: { success },
      });
    } catch (error) {
      console.log(error.message || error);
    }
  });
  next();
}
