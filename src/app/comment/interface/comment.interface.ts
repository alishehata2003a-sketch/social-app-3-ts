import { Types, HydratedDocument } from "mongoose";

export interface IComment {
    content: string;
    author: Types.ObjectId;
    post: Types.ObjectId;
}

export type CommentDocument = HydratedDocument<IComment>;
