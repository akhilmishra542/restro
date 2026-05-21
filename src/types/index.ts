export type Role = "admin" | "manager" | "waiter" | "kitchen";

export interface IUser {
  _id: string;
  name: string;
  email: string;
  role: Role;
  restaurantId: string;
}

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  role: Role;
}
