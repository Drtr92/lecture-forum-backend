import { Router } from "express";
import userController from "../controllers/userController.ts";
import { validate } from "../middlewares/validate.ts";
import { createUserSchema } from "../schemas/user/createUser.ts";
import { loginSchema } from "../schemas/user/login.ts";

// 회원과 관련된 라우터 모음

const router = Router();

// /create -> 회원가입 담당
router.post("/create", validate(createUserSchema), userController.createUser);

// /update -> 회원수정 담당
router.put("/update", () => {});

// /withdraw -> 탈퇴 담당
router.delete("/delete", () => {});

// /login -> 로그인 담당
router.post("/login", validate(loginSchema), userController.login);

export default router;
