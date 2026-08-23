import mongoose from "mongoose";

const auditSchema = new mongoose.Schema(
  {
    actor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    action: {
      type: String,
      required: true,
      trim: true,
      uppercase: true,
      enum: [
        "CREATE",
        "UPDATE",
        "DELETE",
        "READ",
        "SIGNIN",
        "SIGNUP",
        "SIGNOUT",
        "ASSIGN",
      ],
    },
    resource: {
      id: { type: mongoose.Schema.Types.ObjectId, required: true },
      type: {
        type: String,
        required: true,
        trim: true,
        enum: ["USER", "PROJECT", "TASK"],
      },
    },
    request: {
      method: {
        type: String,
        uppercase: true,
        trim: true,
        enum: ["GET", "POST", "PUT", "PATCH", "DELETE"],
      },
      path: {
        type: String,
        trim: true,
      },
    },
    result: {
      success: { type: Boolean },
    },
  },
  {
    timestamps: {
      createdAt: true,
      updatedAt: false,
    },
  },
);

export const auditModel = mongoose.model("Audit", auditSchema);
