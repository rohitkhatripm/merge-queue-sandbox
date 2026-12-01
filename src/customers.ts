import { nextId } from "./ids.js";
import { isEmail } from "./validate.js";

export const NOTE = "customers v1";

export interface Customer {
  id: string;
  name: string;
  email: string;
}

export function makeCustomer(name: string, email: string): Customer {
  if (!isEmail(email)) throw new Error(`bad email: ${email}`);
  return { id: nextId("cus"), name: name.trim(), email: email.toLowerCase() };
}

export function displayName(c: Customer): string {
  return `${c.name} <${c.email}>`;
}
