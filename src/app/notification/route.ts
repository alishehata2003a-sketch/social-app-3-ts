import { Router } from "express";
import { authGuard } from "../../lib/auth/authGuard";
import notificationController from "./controller/notification.controller";

export const notificationRouter = Router();
notificationRouter.use(authGuard);

notificationRouter.get("/", notificationController.getAll);
notificationRouter.get("/unread-count", notificationController.unreadCount);
notificationRouter.patch("/read-all", notificationController.markAllRead);
notificationRouter.patch("/:id/read", notificationController.markRead);
notificationRouter.delete("/:id", notificationController.delete);
