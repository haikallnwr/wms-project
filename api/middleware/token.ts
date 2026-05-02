import jwt from "jsonwebtoken";
import { UserResponse } from "../model/user";

interface resultToken {
  id: number;
  uname: string;
  full_name: string;
  role: string;
}

export const generateToken = async (user: UserResponse): Promise<string> => {
  const token = jwt.sign(
    {
      id: user.id,
      uname: user.uname,
      full_name: user.full_name,
      role: user.role,
    },
    process.env.APP_SECRET as string,
    {
      expiresIn: "5 days",
    },
  );

  return token;
};

export const getDetailToken = async (token: string): Promise<resultToken> => {
  const data = jwt.decode(token) as resultToken;

  return data;
};
