import type { NextFunction, Request, Response } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";
import ENV from "../utils/config";

export const authmiddlware = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const authHeader = req.headers.token as string;
    if (!authHeader) {
      return res.json({
        message: "token header missing",
      });
    }
    const obj = jwt.verify(authHeader , ENV.JWT_SECRET) as JwtPayload;
    req.userId = obj.userId;
    console.log(req.userId);
    next();
  } catch (err) {
    return res.json({
      message: err,
    });
  }
};
