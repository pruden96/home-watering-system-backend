import dotenv from "dotenv";
import path from "path";

const envPath = path.resolve(__dirname, "../../", ".env");
dotenv.config({ path: envPath });

export class Config {
    static readonly PORT = process.env.PORT || 3000;
    static readonly BASE_URL = process.env.BASE_URL || "http://localhost:80";
}
