import { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id:           string;
      role:         string;
      restaurantId: string;
    } & DefaultSession["user"];
  }
}
