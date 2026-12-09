import { Request, Response } from "express";
import prisma from "../config/prisma.ts";
import { CategoryState } from "../generated/prisma/enums.ts";
import categoryService from "../services/categoryService.ts";

const getCategoryList = async (req:Request, res:Response) => {
    try {
        // 서비스에게 전달. 지금 등록되어있는 카테고리 목록을 다오 했다간, SELECT * FROM categories 해버림
        // 서비스에게 status가 ACTIVE 인 것들만 달라고 해야함
        const result = await categoryService.getCategoryList(CategoryState.ACTIVE);
        res.status(200).json({
            message: "카테고리 목록을 성공적으로 불러왔습니다.",
            data: result,
        })
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "카테고리 목록 조회 시 서버 에러가 발생되었습니다.",
        });
    }
};

export default {
    getCategoryList
}