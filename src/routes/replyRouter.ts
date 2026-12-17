import {Router} from "express";
import replyController from "../controllers/replyController.ts";
import {authenticate} from "../middlewares/auth.ts";
import {validate} from "../middlewares/validate.ts";
import {ReplySchema} from "../schemas/reply/replySchema.ts";

const router = Router();

router.post("/:postId", authenticate, validate(ReplySchema), replyController.createReply);
router.put("/replyId", authenticate, validate(ReplySchema), replyController.updateReply);
router.delete("/replyId", authenticate, replyController.deleteReply);

export default router;