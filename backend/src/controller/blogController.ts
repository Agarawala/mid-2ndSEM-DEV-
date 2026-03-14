import { type Request, type Response } from "express";
import { blogSchema } from "../utils/type";
import { prisma } from "../../db";

export const createBlog = async (req: Request, res: Response) => {
  const { success, data } = blogSchema.safeParse(req.body);
  
  if (!success) {
    return res.json({
      message: "wrong inputs",
    });
  }

const user = await prisma.user.findFirst({
    where: {
      id: Number(req.userId),
    },
  });

  const blogs = await prisma.blogs.create({
    data: {
      title: data.title,
      Content: data.content,
      userId: Number(req.userId),
      author : user?.name!,
     
    },
  });

  res.json({
    message: {
      title: blogs.title,
      content: blogs.Content,
    },
  });
  
};

export const getallBlog = async (req: Request, res: Response) => {
  
  const blogs = await prisma.blogs.findMany({
    where: {
      userId: Number(req.userId),
    },
  });

  res.json({
    message: blogs,
  });
};

export const getABlog  = async (req : Request, res : Response) => {

}