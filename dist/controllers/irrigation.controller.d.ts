import { Request, Response } from "express";
export declare const getIrrigationStatus: (req: Request, res: Response) => Promise<void>;
export declare const startManualIrrigation: (req: Request, res: Response) => Promise<void>;
export declare const scheduleTask: (req: Request, res: Response) => Promise<void>;
export declare const getTasks: (req: Request, res: Response) => Promise<void>;
export declare const setActiveTask: (req: Request, res: Response) => Promise<void>;
export declare const removeActiveTask: (req: Request, res: Response) => Promise<void>;
//# sourceMappingURL=irrigation.controller.d.ts.map