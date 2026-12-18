import { AbstractRepository } from "../../../lib/db/abstract.repository";
import { Notification } from "../model/notification.model";
import { INotification } from "../interface/notification.interface";

export class NotificationRepository extends AbstractRepository<INotification> {
    constructor() {
        super(Notification);
    }

    findByRecipient(recipient: string, page: number) {
        return Notification.find({ recipient }).sort({ createdAt: -1 })
            .skip((page - 1) * 20).limit(20).populate("sender", "userName profilePicturePath");
    }

    countUnread(recipient: string) {
        return Notification.countDocuments({ recipient, isRead: false });
    }

    markAllRead(recipient: string) {
        return Notification.updateMany({ recipient, isRead: false }, { isRead: true });
    }

    delete(id: string) {
        return Notification.deleteOne({ _id: id });
    }

    deleteByTarget(target: string) {
        return Notification.deleteMany({ target });
    }
}

export default new NotificationRepository();
