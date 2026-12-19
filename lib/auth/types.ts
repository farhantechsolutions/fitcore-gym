export type Role = "OWNER" | "MANAGER" | "RECEPTIONIST" | "TRAINER";

export type Actor = {
  id: string;
  name: string;
  email: string;
  role: Role;
};
