"use server"
import { prisma } from "@/lib/prisma"
import bcrypt from "bcrypt"
import { signOut } from "@/auth";

export async function registerUser(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  const hashedPassword = await bcrypt.hash(password, 10);

  try {
    await prisma.user.create({
      data: { email, password: hashedPassword }
    });
    return { success: true };
  } catch (e) {
    return { success: false, error: "User already exists" };
  }
}

export async function handleSignOut() {
  await signOut({ redirectTo: "/auth" });
}