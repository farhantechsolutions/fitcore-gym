export type LoginFieldErrors = {
  email?: string;
  password?: string;
};

export type LoginActionState = {
  status: "idle" | "error";
  message?: string;
  fieldErrors?: LoginFieldErrors;
};

export const initialLoginState: LoginActionState = {
  status: "idle",
};
