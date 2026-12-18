import { Schema, model } from "mongoose";
import { IComment } from "../interface/comment.interface";

export * from "../interface/comment.interface";

const schema = new Schema<IComment>({
    content: { type: String, required: true, trim: true, maxlength: 500 },
    author: { type: Schema.Types.ObjectId, ref: "User", required: true },
    post: { type: Schema.Types.ObjectId, ref: "Post", required: true, index: true },
}, { timestamps: true });

export const Comment = model<IComment>("Comment", schema);
