import { Response, NextFunction } from "express";
import { AuthRequest } from "../interface/request.interface";
import { env } from "../config/env";
import { cache } from "../cache/init";
import userRepository from "../../app/user/repository/user.repository";
import { AppError } from "../error";
import { TUserPayload, verifyToken } from "../../app/auth/utils";

export type { AuthRequest };

export async function authGuard(req: AuthRequest, _res: Response, next: NextFunction) {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) throw new AppError("Unauthorized", 401);
    const payload = verifyToken(token, env.jwt.accessSecret);
    const user = await userRepository.getOne({ _id: payload.id });
    const session = await cache.get(`session:${payload.id}:${payload.sid}`);
    if (!user || !session || user.tokenVersion !== payload.ver) throw new AppError("Session expired", 401);
    req.user = payload;
    next();
}
