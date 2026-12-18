import { AbstractRepository } from "../../../lib/db/abstract.repository";
import { Comment } from "../model/comment.model";
import { IComment } from "../interface/comment.interface";

export class CommentRepository extends AbstractRepository<IComment> {
    constructor() {
        super(Comment);
    }

    findByPost(post: string) {
        return Comment.find({ post }).sort({ createdAt: 1 });
    }

    delete(id: string) {
        return Comment.deleteOne({ _id: id });
    }

    deleteByPost(post: string) {
        return Comment.deleteMany({ post });
    }
}

export default new CommentRepository();
