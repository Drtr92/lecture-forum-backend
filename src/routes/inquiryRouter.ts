import { Router } from "express";
import { authenticate } from "../middlewares/auth.ts";
import inquiryController from "../controllers/inquiryController.ts";
import { validate } from "../middlewares/validate.ts";
import { createInquirySchema } from "../schemas/inquiry/createInquiry.ts";

const router = Router();

router.get("/", authenticate, inquiryController.getInquiryList);
router.get("/:inquiryId", authenticate, inquiryController.getInquiry);
router.post("/", authenticate, validate(createInquirySchema), inquiryController.createInquiry);


export default router;