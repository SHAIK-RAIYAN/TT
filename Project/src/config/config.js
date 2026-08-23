import { config } from "dotenv";
config();

export const JWT_SECRET = process.env.JWT_SECRET;
export const SALT_ROUNDS = 4;
export const MONGO_URL = process.env.MONGO_URL;
