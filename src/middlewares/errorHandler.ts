import { Request, Response } from "express";

export const errorHandler = (err: Error, req: Request, res: Response) => {
    console.error(err.message);
    res.status(400).json({ Error: err.message });
};
