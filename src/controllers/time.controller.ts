import { Request, Response } from "express";
import { getCurrentTime } from "../services/time.service";

export const timeController = (req: Request, res: Response) => {
    const currentTime = getCurrentTime();
    res.status(200).json(currentTime);
};
