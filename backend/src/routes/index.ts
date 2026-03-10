import express , { Router } from "express";
import authRoute from "./authRoute";
import blogRouter from "./blogRoute";
import { authmiddlware } from "../middleware/auth.middleware";
import { upload } from "../controller/s3Controller";
// import blogRoute from "./blogRoute";
const app = express()

const router = Router();

router.use("/auth", authRoute);
router.use(authmiddlware)
router.use("/blogs", blogRouter);
router.use("/upload", upload);

export default router;