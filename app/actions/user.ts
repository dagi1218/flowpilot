"use server";

import { createUser } from "@/lib/user";
import { registerSchema } from "@/lib/validation/auth";

export async function registerUser(formData: FormData) {
const rawData = {
  name: formData.get("name"),
  email: formData.get("email"),
  password: formData.get("password"),
};

const result = registerSchema.safeParse(rawData);
if (!result.success) {
  
  return;
}

const data = result.data;
const response = await createUser(result.data);
}