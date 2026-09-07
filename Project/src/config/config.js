import { config } from "dotenv";
config();

export const JWT_SECRET = process.env.JWT_SECRET;
export const SALT_ROUNDS = 4;
export const MONGO_URL = process.env.MONGO_URL;
// export const RESEND_APIKEY = process.env.RESEND_EMAIL_APIKEY;
// export const RESEND_FROM = "onboarding@resend.dev";
export const mailUser = process.env.SMTP_USER;
export const mailPass = process.env.SMTP_PASS;
