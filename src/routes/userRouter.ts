import { Router } from "express";
import userController from "../controllers/userController.ts";
import { validate } from "../middlewares/validate.ts";
import { createUserSchema } from "../schemas/user/createUser.ts";
import { loginSchema } from "../schemas/user/login.ts";
import { authenticate } from "../middlewares/auth.ts";
import { updateUserSchema } from "../schemas/user/updateUser.ts";
import { updatePasswordSchema } from "../schemas/user/updatePassword.ts";

// 회원과 관련된 라우터 모음

const router = Router();

router.get("/", authenticate, userController.getMe)
// /create -> 회원가입 담당
router.post("/create", validate(createUserSchema), userController.createUser);

// /update -> 회원수정 담당
router.patch("/", authenticate, validate(updateUserSchema), userController.updateUser);

// /withdraw -> 탈퇴 담당
router.delete("/delete", () => {});

// /login -> 로그인 담당
router.post("/login", validate(loginSchema), userController.login);

router.put("/", authenticate, validate(updatePasswordSchema), userController.updatePassword);

export default router;
