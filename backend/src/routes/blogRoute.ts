import { Router } from "express";
import { register, login } from "../controller/authController";
import { createBlog, getallBlog } from "../controller/blogController";

const blogRouter = Router();

blogRouter.post("/createBlog",createBlog);
blogRouter.get("/getallBlog", getallBlog);

export default blogRouter;