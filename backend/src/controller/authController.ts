import type { Request, Response } from "express";
import bcrypt, { compare, compareSync } from "bcrypt";
import jwt from "jsonwebtoken";
import { prisma } from "../../db";
import ENV from "../utils/config";
import { loginSchema, registerSchema } from "../utils/type";

export const register = async (req: Request, res: Response) => {
  const { success, data, error } = registerSchema.safeParse(req.body);
  if (!success) {
    return res.status(400).json({ message: error.message });
  }
  const { email, password, name } = data;

  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) {
    return res.status(409).json({ message: "User already exists" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({
    data: { email, password: hashedPassword, name },
  });

  return res.status(201).json({
    message: "Signup successful",
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      createdAt: user.createdAt,
    },
  });
};


export const login = async (req: Request, res: Response) => {
  //write code in here
  const { success, data } = loginSchema.safeParse(req.body);
  if (!success) {
    return res.status(400).json({
      message: "wrong inputs",
    });
  }

  const user = await prisma.user.findFirst({
    where: {
      email: data.email,
    },
  });

  if (!user) {
    return res.json({
      message: "User not exists",
    });
  }
  bcrypt.compareSync(data.password , user.password) 
   if( bcrypt.compareSync(data.password , user.password) ){
     return res.json({
      message : "wrong password"
     })
   }
  const token = jwt.sign(
    {userId: user.id },
    ENV.JWT_SECRET,
  );

  res.json({
    message: {
      email: user.email,
      token: token,
    },
  });

};