import { compare, hash } from "bcryptjs";
import {
  getPasswordPolicyError,
  PASSWORD_MAX_BYTES,
  passwordByteLength,
} from "./password-limits";

const BCRYPT_COST = 12;

export async function hashPassword(password: string): Promise<string> {
  const policyError = getPasswordPolicyError(password);

  if (policyError) {
    throw new Error(policyError);
  }

  return hash(password, BCRYPT_COST);
}

export async function verifyPassword(
  password: string,
  passwordHash: string,
): Promise<boolean> {
  if (passwordByteLength(password) > PASSWORD_MAX_BYTES) {
    return false;
  }

  return compare(password, passwordHash);
}
