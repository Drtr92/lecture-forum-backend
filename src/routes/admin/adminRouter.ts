import { Router } from "express";
import { authenticate, requiredAdmin } from "../../middlewares/auth.ts";
import adminUserController from "../../controllers/admin/adminUserController.ts";

// 관리자용 라우터
// 이 라우터에는 일반 사용자는 도착되지 말아야 됨 <- 사용자 권한 검증
const router = Router();
router.use(authenticate);
router.use(requiredAdmin);

router.get("user/list", adminUserController.getUserList);

export default router;
