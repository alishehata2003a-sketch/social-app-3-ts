import commentRepository from "../repository/comment.repository";
import postRepository from "../../post/repository/post.repository";
import postService from "../../post/service/post.service";
import notificationService from "../../notification/service/notification.service";
import { NotificationType } from "../../notification/enum";
import { CreateCommentDto, UpdateCommentDto } from "../dto/comment.dto";
import * as errors from "../errors";

class CommentService {
    private readonly commentRepository = commentRepository;
    private readonly postRepository = postRepository;
    private readonly postService = postService;
    private readonly notificationService = notificationService;

    private find = async (id: string) => {
        const comment = await this.commentRepository.getOne({ _id: id });
        if (!comment) throw errors.commentNotFound;
        return comment;
    };

    create = async (myId: string, postId: string, createCommentDto: CreateCommentDto) => {
        const post = await this.postService.findVisible(myId, postId);
        const comment = await this.commentRepository.create({ ...createCommentDto, author: myId as any, post: postId as any });
        await this.notificationService.notify(myId, post.author.toString(), NotificationType.COMMENT, postId);
        return comment;
    };

    getByPost = async (myId: string, postId: string) => {
        await this.postService.findVisible(myId, postId);
        return this.commentRepository.findByPost(postId);
    };

    getOne = async (myId: string, id: string) => {
        const comment = await this.find(id);
        await this.postService.findVisible(myId, comment.post.toString());
        return comment;
    };

    update = async (myId: string, id: string, updateCommentDto: UpdateCommentDto) => {
        const comment = await this.find(id);
        if (!comment.author.equals(myId)) throw errors.notCommentOwner;
        return this.commentRepository.update({ _id: id }, updateCommentDto);
    };

    delete = async (myId: string, id: string) => {
        const comment = await this.find(id);
        if (!comment.author.equals(myId)) {
            const post = await this.postRepository.getOne({ _id: comment.post });
            if (!post?.author.equals(myId)) throw errors.cannotDeleteComment;
        }
        await this.commentRepository.delete(id);
    };
}

export default new CommentService();
