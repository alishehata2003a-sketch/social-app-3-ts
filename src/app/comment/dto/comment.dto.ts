import { z } from "zod";

const content = z.string().trim().min(1).max(500);

export const createCommentDto = z.object({ content }).strict();
export const updateCommentDto = z.object({ content }).strict();

export type CreateCommentDto = z.infer<typeof createCommentDto>;
export type UpdateCommentDto = z.infer<typeof updateCommentDto>;
