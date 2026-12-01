
// 관리자용 Category 라우터 : /admin/category가 붙어야 도착

import { Router } from "express";

const router = Router();

router.get("/list", adminCategoryController);

export default router;