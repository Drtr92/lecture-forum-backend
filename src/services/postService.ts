import { PostCreateInput, PostUpdateInput } from "../generated/prisma/models/Post.ts";
import prisma from "../config/prisma.ts";

const getPostById = async (id: number) => {
    return await prisma.post.findUnique({
        where: { id },
    });
};

const createPost = async (data: PostCreateInput) => {
    return await prisma.post.create({
        data
    });
};

const updatePost = async (data: PostUpdateInput) => {}

export default {
    getPostById,
    createPost,
    updatePost,
};