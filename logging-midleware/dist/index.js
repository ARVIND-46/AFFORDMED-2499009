import axios from "axios";
import dotenv from "dotenv";
dotenv.config();
const EVAL_TOKEN = process.env.EVAL_TOKEN || "your_bearer_token_here";
export const logRequest = async (req, res, next) => {
    const logData = {
        method: req.method,
        path: req.path,
        timestamp: new Date().toISOString(),
    };
    try {
        await axios.post("https://api.example.com/log", logData, {
            headers: {
                Authorization: `Bearer ${EVAL_TOKEN}`,
            },
        });
    }
    catch (error) {
        console.error("Logging failed:", error);
    }
    next();
};
