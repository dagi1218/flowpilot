"use server";

import { createUser } from "@/lib/user";
import { registerSchema } from "@/lib/validation/auth";
import { redirect } from "next/navigation";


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
await createUser(result.data);
redirect("/login");
}