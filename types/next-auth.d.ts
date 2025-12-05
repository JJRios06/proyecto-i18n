// eslint-disable-next-line @typescript-eslint/no-unused-vars
import NextAuth from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: number;
      email: string;
      language: string;
    };
  }

  interface User {
    id: number;
    email: string;
    language: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: number;
    language: string;
  }
}