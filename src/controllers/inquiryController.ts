import { Response } from "express";
import { AuthRequest } from "../middlewares/auth.ts";
import inquiryService from "../services/inquiryService.ts";
import { CreateInquiryInputType } from "../schemas/inquiry/createInquiry.ts";
import { InquiryCreateInput } from "../generated/prisma/models/Inquiry.ts";

const getInquiryList = async (req: AuthRequest, res: Response) => {
    try {
        // 사용자 ID를 꺼내고
        const user = req.user;
        if (!user) {
            return res.status(403).json({ message: "로그인이 필요한 서비스입니다." });
        }
        const userId = user.id;
        // 페이지네이션에 필요한 page와 size를 꺼내야 함 <= 쿼리스트링에서
        const page = Number(req.query.page) || 1;
        const size = Number(req.query.size) || 20;

        const result = await inquiryService.getInquiryList(userId, page, size);
        return res.status(200).json({
            message: "1:1 문의 목록 조회가 완료되었습니다.",
            data: result,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "1:1 문의 목록 조회 중 서버 오류가 발생되었습니다.",
        });
        return;
    }
};

const getInquiry = async (req: AuthRequest<{ inquiryId: string }>, res: Response) => {
    try {
        const user = req.user;
        if (!user) {
            return res.status(403).json({ message: "로그인이 필요한 서비스입니다." });
        }
        const userId = user.id;
        const inquiryId = Number(req.params.inquiryId);
        if (isNaN(inquiryId)) {
            return res.status(400).json({ message: "조회하려는 문의 ID가 존재하지 않습니다. " });
        }

        const result = await inquiryService.getInquiry(userId, inquiryId);
        return res.status(200).json({
            message: "1:1 문의 조회가 완료되었습니다.",
            data: result,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "1:1 문의 조회가 서버 오류로 실패 되었습니다.",
        });
        return;
    }
};

const createInquiry = async (req: AuthRequest, res: Response) => {
    try {
        const user = req.user;
        if (!user) {
            return res.status(403).json({ message: "로그인이 필요한 서비스입니다." });
        }
        const userId = user.id;

        const input: InquiryCreateInput = {
            user: { connect: { id: userId }},
            ...req.body,
        };

        const result = await inquiryService.createInquiry(input);
        res.status(200).json({
            message: "1:1 문의 생성이 완료되었습니다.",
            data: result,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "1:1 문의 생성 중 서버 오류가 발생되었습니다.",
        });
    }
};

export default {
    getInquiryList,
    getInquiry,
    createInquiry,
};
